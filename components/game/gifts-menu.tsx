'use client'

import { useEffect, useRef, useState } from 'react'
import { Crown, Gift, Loader2, RotateCcw, Sparkles, Timer, X, Zap } from 'lucide-react'
import {
  AD_COOLDOWN_MS,
  buySupporterPack,
  claimReward,
  restorePurchases,
  rewardFaithAmount,
  useMonetization,
  type RewardKind,
} from '@/lib/game/monetization'
import { setPaused, useGame } from '@/lib/game/store'
import { cn } from '@/lib/utils'

function useNow(active: boolean) {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    if (!active) return
    const id = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(id)
  }, [active])
  return now
}

const formatClock = (ms: number) => {
  const total = Math.ceil(ms / 1000)
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`
}

export function useRewardCooldown() {
  const { lastRewardAt } = useMonetization()
  const now = useNow(true)
  return Math.max(0, lastRewardAt + AD_COOLDOWN_MS - now)
}

export function BoostBadge() {
  const boost = useGame((s) => Math.ceil(s.boostTimer))
  if (boost <= 0) return null
  return (
    <p className="flex items-center gap-1 text-[11px] font-medium tabular-nums text-[#9be38a]">
      <Zap className="size-3" aria-hidden="true" />
      Double faith {formatClock(boost * 1000)}
    </p>
  )
}

export function GiftsMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const dialogRef = useRef<HTMLDivElement>(null)
  const { native, adsReady, storeReady, supporter, busy, price } = useMonetization()
  const cooldown = useRewardCooldown()
  const faithGift = useGame(() => rewardFaithAmount())

  useEffect(() => {
    if (!open) return
    setPaused(true, 'gifts')
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    dialogRef.current?.focus()
    return () => {
      window.removeEventListener('keydown', onKey)
      setPaused(false, 'gifts')
    }
  }, [open, onClose])

  if (!open) return null

  const canReward = cooldown === 0 && !busy
  const claim = async (kind: RewardKind) => {
    onClose()
    await claimReward(kind)
  }

  return (
    <div
      className="pointer-events-auto absolute inset-0 z-50 flex items-center justify-center bg-[#060817]/70 p-4 backdrop-blur-sm"
      onPointerDown={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="gifts-title"
        tabIndex={-1}
        className="w-full max-w-md rounded-3xl border border-white/10 bg-[#0c1028]/95 p-5 text-[#f4ecd8] shadow-2xl shadow-black/60 outline-none sm:p-6"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-display text-[10px] uppercase tracking-[0.3em] text-[#f5c451]/80">Offerings</p>
            <h2 id="gifts-title" className="font-display mt-1 text-2xl font-semibold">
              Heavenly Gifts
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

        <section className="mt-5" aria-labelledby="gifts-rewards">
          <div className="flex items-center justify-between">
            <h3 id="gifts-rewards" className="text-sm font-semibold">
              Heavenly gifts
            </h3>
            {cooldown > 0 && (
              <span className="flex items-center gap-1 text-[11px] tabular-nums text-[#f4ecd8]/60">
                <Timer className="size-3" aria-hidden="true" />
                Ready in {formatClock(cooldown)}
              </span>
            )}
          </div>
          <p className="mt-1 text-xs leading-relaxed text-[#f4ecd8]/60">
Optional blessings included with the game. No ads.
          </p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <RewardButton
              icon={<Sparkles className="size-5 text-[#f5c451]" aria-hidden="true" />}
              title={`+${faithGift} faith`}
              detail="Instant"
              disabled={!canReward}
              loading={busy === 'ad'}
              onClick={() => claim('faith')}
            />
            <RewardButton
              icon={<Zap className="size-5 text-[#9be38a]" aria-hidden="true" />}
              title="2x faith"
              detail="For 10 minutes"
              disabled={!canReward}
              loading={busy === 'ad'}
              onClick={() => claim('boost')}
            />
          </div>
        </section>

      </div>
    </div>
  )
}

function RewardButton({
  icon,
  title,
  detail,
  disabled,
  loading,
  onClick,
}: {
  icon: React.ReactNode
  title: string
  detail: string
  disabled: boolean
  loading: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={cn(
        'flex flex-col items-center gap-1 rounded-2xl border border-white/10 bg-white/5 px-3 py-3 text-center transition',
        'hover:border-[#f5c451]/40 hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:border-white/10 disabled:hover:bg-white/5',
        'focus-visible:outline-2 focus-visible:outline-[#f5c451]',
      )}
    >
      {loading ? <Loader2 className="size-5 animate-spin text-[#f5c451]" aria-hidden="true" /> : icon}
      <span className="text-sm font-semibold tabular-nums">{title}</span>
      <span className="text-[11px] text-[#f4ecd8]/55">{detail}</span>
    </button>
  )
}
