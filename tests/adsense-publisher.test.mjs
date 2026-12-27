import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'

test('Godlight web ships no AdSense loader, publisher tag, or ads.txt seller record', () => {
  const layout = readFileSync(new URL('../app/layout.tsx', import.meta.url), 'utf8')
  assert.doesNotMatch(layout, /adsbygoogle|googlesyndication|google-adsense-account|ca-pub-\d+/)
  assert.equal(existsSync(new URL('../public/ads.txt', import.meta.url)), false)
})
