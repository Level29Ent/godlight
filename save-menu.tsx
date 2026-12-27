'use client'

import { useEffect, useRef, useState } from 'react'
import useSWR, { useSWRConfig } from 'swr'
import { CloudUpload, FolderOpen, Loader2, RotateCcw, Trash2, Users, Sparkles, X } from 'lucide-react'
import { deleteSave, listSaves, loadGame, saveGame } from '@/app/actions/saves'
import { ensureGuest, useSession } from '@/lib/auth-client'
import { AUTOSAVE_INTERVAL_MS, AUTOSAVE_SLOT, SLOT_COUNT, type SaveSummary } from '@/lib/game/save-slots'
import { exportSave, importSave, say, setPaused, useGame } from '@/lib/game/store'
import { sfx } from '@/lib/game/audio'
import { cn } from '@/lib/utils'

const savesKey = (userId: string) => ['saves', userId] as const

function useSaves(userId: string | undefined) {
  return useSWR(userId ? savesKey(userId) : null, () => listSaves())
}

export function SaveMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { data: session } = useSession()
  const dialogRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    setPaused(true)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    dialogRef.current?.focus()
    return () => {
      window.removeEventListener('keydown', onKey)
      setPaused(false)
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className="absolute inset-0 z-20 flex items-center justify-center bg-[#060817]/70 p-4 backdrop-blur-sm"
      onPointerDown={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="save-menu-title"
        tabIndex={-1}
        className="w-full max-w-md rounded-3xl border border-white/10 bg-[#0c1028]/95 p-5 text-[#f4ecd8] shadow-2xl shadow-black/60 outline-none sm:p-6"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-display text-[10px] uppercase tracking-[0.3em] text-[#f5c451]/80">Device saves</p>
            <h2 id="save-menu-title" className="font-display mt-1 text-2xl font-semibold">
              Chronicles
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex size-8 items-center justify-center rounded-full border border-white/10 text-[#f4ecd8]/70 transition hover:bg-white/10 hover:text-[#f4ecd8] focus-visible:outline-2 focus-visible:outline-[#f5c451]"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5">
          <SlotList
            userId={session.user.id}
            onClose={onClose}
          />
        </div>
      </div>
    </div>
  )
}

function SlotList({
  userId,
  onClose,
}: {
  userId: string
  onClose: () => void
}) {
  const { data: saves, isLoading, mutate } = useSaves(userId)
  const started = useGame((s) => s.started)
  const gameOver = useGame((s) => s.gameOver)
  const canSave = started && !gameOver
  const [busy, setBusy] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const bySlot = new Map((saves ?? []).map((s) => [s.slot, s]))
  const slots = [AUTOSAVE_SLOT, ...Array.from({ length: SLOT_COUNT }, (_, i) => i + 1)]

  async function run(key: string, fn: () => Promise<void>) {
    setBusy(key)
    setError(null)
    try {
      await fn()
    } catch {
      setError('The heavens are clouded. Please try again.')
      sfx('error')
    } finally {
      setBusy(null)
    }
  }

  const onSave = (slot: number) =>
    run(`save-${slot}`, async () => {
      const data = exportSave()
      await saveGame(slot, `World ${slot}`, data)
      await mutate()
      sfx('complete')
      say(`World saved to slot ${slot}.`, 'good')
    })

  const onLoad = (slot: number) =>
    run(`load-${slot}`, async () => {
      const data = await loadGame(slot)
      if (!data || !importSave(data)) throw new Error('Invalid save')
      sfx('start')
      say(slot === AUTOSAVE_SLOT ? 'Autosave restored.' : `World ${slot} restored.`, 'good')
      onClose()
    })

  const onDelete = (slot: number) =>
    run(`delete-${slot}`, async () => {
      await deleteSave(slot)
      await mutate()
    })

  return (
    <div>
      <div className="flex items-center justify-between gap-3 rounded-2xl bg-white/5 px-3.5 py-2.5">
        <p className="min-w-0 text-xs text-[#f4ecd8]/70">
          Worlds are saved on this device and are available offline.
        </p>
      </div>

      <ul className="mt-4 flex flex-col gap-2.5">
        {slots.map((slot) => (
          <SlotRow
            key={slot}
            slot={slot}
            save={bySlot.get(slot)}
            loading={isLoading}
            canSave={canSave && slot !== AUTOSAVE_SLOT}
            busy={busy}
            onSave={() => onSave(slot)}
            onLoad={() => onLoad(slot)}
            onDelete={() => onDelete(slot)}
          />
        ))}
      </ul>

      {error && (
        <p role="alert" className="mt-3 text-xs text-[#ff9a7a]">
          {error}
        </p>
      )}
      <p className="mt-4 text-[11px] leading-relaxed text-[#f4ecd8]/45">
        Your world autosaves every minute while you play. The game is paused while this menu is open.
      </p>
      <a
        href="https://level29ent.com/beta"
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 flex w-full items-center justify-center gap-2 rounded-full border border-[#f5c451]/40 bg-[#f5c451]/10 px-4 py-2.5 font-display text-xs font-semibold text-[#f5c451] transition hover:bg-[#f5c451]/20 focus-visible:outline-2 focus-visible:outline-[#f5c451]"
      >
        More Level 29 Games
        <span aria-hidden="true">↗</span>
      </a>
    </div>
  )
}

function SlotRow({
  slot,
  save,
  loading,
  canSave,
  busy,
  onSave,
  onLoad,
  onDelete,
}: {
  slot: number
  save: SaveSummary | undefined
  loading: boolean
  canSave: boolean
  busy: string | null
  onSave: () => void
  onLoad: () => void
  onDelete: () => void
}) {
  const isAuto = slot === AUTOSAVE_SLOT
  const btn =
    'flex size-8 items-center justify-center rounded-full border border-white/10 transition hover:bg-white/10 disabled:pointer-events-none disabled:opacity-30 focus-visible:outline-2 focus-visible:outline-[#f5c451]'
  const label = isAuto ? 'Autosave' : `Slot ${slot}`

  return (
    <li
      className={cn(
        'flex items-center gap-3 rounded-2xl border px-3.5 py-3',
        save ? 'border-[#f5c451]/20 bg-[#f5c451]/[0.04]' : 'border-dashed border-white/10',
      )}
    >
      <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-white/5 font-display text-sm text-[#f5c451]">
        {isAuto ? <RotateCcw className="size-4" aria-hidden="true" /> : slot}
      </div>
      <div className="min-w-0 flex-1">
        <p className="font-display text-sm font-semibold">{label}</p>
        {loading ? (
          <p className="mt-0.5 text-[11px] text-[#f4ecd8]/40">Loading…</p>
        ) : save ? (
          <p className="mt-0.5 flex items-center gap-2.5 text-[11px] tabular-nums text-[#f4ecd8]/60">
            <span className="flex items-center gap-1">
              <Users className="size-3 text-[#9ecbff]" aria-hidden="true" />
              {save.followers}
            </span>
            <span className="flex items-center gap-1">
              <Sparkles className="size-3 text-[#f5c451]" aria-hidden="true" />
              {save.faith}
            </span>
            <span>{timeAgo(save.updatedAt)}</span>
          </p>
        ) : (
          <p className="mt-0.5 text-[11px] text-[#f4ecd8]/40">{isAuto ? 'Nothing autosaved yet' : 'Empty'}</p>
        )}
      </div>
      <div className="flex shrink-0 items-center gap-1.5">
        {!isAuto && (
          <button
            type="button"
            onClick={onSave}
            disabled={!canSave || busy !== null}
            aria-label={save ? `Overwrite ${label}` : `Save to ${label}`}
            title={save ? 'Overwrite' : 'Save'}
            className={cn(btn, 'text-[#f5c451]')}
          >
            {busy === `save-${slot}` ? <Loader2 className="size-3.5 animate-spin" aria-hidden="true" /> : <CloudUpload className="size-3.5" aria-hidden="true" />}
          </button>
        )}
        <button
          type="button"
          onClick={onLoad}
          disabled={!save || busy !== null}
          aria-label={`Load ${label}`}
          title="Load"
          className={cn(btn, 'text-[#9ecbff]')}
        >
          {busy === `load-${slot}` ? <Loader2 className="size-3.5 animate-spin" aria-hidden="true" /> : <FolderOpen className="size-3.5" aria-hidden="true" />}
        </button>
        {!isAuto && (
          <button
            type="button"
            onClick={onDelete}
            disabled={!save || busy !== null}
            aria-label={`Delete ${label}`}
            title="Delete"
            className={cn(btn, 'text-[#ff9a7a]')}
          >
            {busy === `delete-${slot}` ? <Loader2 className="size-3.5 animate-spin" aria-hidden="true" /> : <Trash2 className="size-3.5" aria-hidden="true" />}
          </button>
        )}
      </div>
    </li>
  )
}

function timeAgo(iso: string) {
  const seconds = Math.round((new Date(iso).getTime() - Date.now()) / 1000)
  const rtf = new Intl.RelativeTimeFormat(undefined, { numeric: 'auto' })
  const abs = Math.abs(seconds)
  if (abs < 60) return rtf.format(seconds, 'second')
  if (abs < 3600) return rtf.format(Math.round(seconds / 60), 'minute')
  if (abs < 86400) return rtf.format(Math.round(seconds / 3600), 'hour')
  return rtf.format(Math.round(seconds / 86400), 'day')
}

export function Autosave() {
  const { data: session, isPending } = useSession()
  const userId = session?.user.id
  const started = useGame((s) => s.started)
  const gameOver = useGame((s) => s.gameOver)
  const { mutate } = useSWRConfig()

  useEffect(() => {
    if (started && !isPending && !userId) ensureGuest()
  }, [started, isPending, userId])

  useEffect(() => {
    if (!userId || !started || gameOver) return
    const id = window.setInterval(async () => {
      try {
        await saveGame(AUTOSAVE_SLOT, 'Autosave', exportSave())
        mutate(savesKey(userId))
      } catch {
        // Autosave is best-effort; manual saves surface errors.
      }
    }, AUTOSAVE_INTERVAL_MS)
    return () => window.clearInterval(id)
  }, [userId, started, gameOver, mutate])

  return null
}

export function ContinueButton({ onOpenSaves }: { onOpenSaves: () => void }) {
  const { data: session } = useSession()
  const { data: saves } = useSaves(session?.user.id)
  const hasSaves = (saves?.length ?? 0) > 0
  return (
    <button
      type="button"
      onClick={onOpenSaves}
      className="font-display mt-3 rounded-full border border-[#f5c451]/40 px-8 py-2.5 text-sm font-semibold text-[#f5c451] transition hover:bg-[#f5c451]/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5c451]"
    >
      {hasSaves ? 'Continue a saved world' : 'Your saved worlds'}
    </button>
  )
}
