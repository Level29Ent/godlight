import test from 'node:test'
import assert from 'node:assert/strict'
import { crashCode } from '../lib/game/runtime-errors.ts'

test('Capacitor and offline web sessions use device saves without network access', async () => {
  const previousWindow = globalThis.window
  const previousFetch = globalThis.fetch
  const data = new Map()
  try {
    globalThis.fetch = () => { throw new Error('Unexpected network request') }
    for (const protocol of ['capacitor:', 'https:']) {
      globalThis.window = {
        location: { protocol, origin: protocol === 'capacitor:' ? 'capacitor://localhost' : 'https://godlight.app' },
        localStorage: {
          getItem: key => data.get(key) ?? null,
          setItem: (key, value) => data.set(key, value),
          removeItem: key => data.delete(key),
        },
      }
      const auth = await import('../lib/auth-client.ts')
      const saves = await import('../app/actions/saves.ts')
      const session = auth.useSession()
      assert.equal(session.isPending, false)
      assert.equal(session.data.user.isAnonymous, true)
      assert.deepEqual(await auth.ensureGuest(), session.data)
      const world = { followers: [], faith: 42 }
      await saves.saveGame(1, 'Offline world', world)
      assert.deepEqual(await saves.loadGame(1), world)
      assert.equal((await saves.listSaves()).find(save => save.slot === 1)?.name, 'Offline world')
    }
  } finally {
    globalThis.window = previousWindow
    globalThis.fetch = previousFetch
  }
})

test('unavailable or damaged device save slots do not prevent listing saves', async () => {
  const previousWindow = globalThis.window
  try {
    const { listSaves } = await import('../app/actions/saves.ts')
    globalThis.window = { localStorage: { getItem: () => 'null' } }
    assert.deepEqual(await listSaves(), [])
    globalThis.window = {
      get localStorage() { throw new Error('Storage unavailable') },
    }
    assert.deepEqual(await listSaves(), [])
  } finally {
    globalThis.window = previousWindow
  }
})

test('the reported iOS crash code identifies the unsupported Capacitor auth URL', () => {
  const error = new Error("Invalid base URL: capacitor://localhost. URL must include 'http://' or 'https://'")
  error.name = 'BetterAuthError'
  assert.equal(crashCode(error), 'GL-823EEEAB')
})
