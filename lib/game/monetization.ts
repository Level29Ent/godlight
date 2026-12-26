import { useSyncExternalStore } from 'react'
import { Capacitor } from '@capacitor/core'
import { grantBoost, grantFaith, say, setPaused, state } from './store'
import { sfx, setAdAudioMuted } from './audio'
import { createInterstitialController } from './interstitial'

export const SUPPORTER_ENTITLEMENT = 'supporter'
export const AD_COOLDOWN_MS = 4 * 60 * 1000
export const BOOST_SECONDS = 10 * 60

const LAST_REWARD_KEY = 'godlight:last-reward-at'
const SUPPORTER_CACHE_KEY = 'godlight:supporter'

// Google's official sample IDs serve test ads until real AdMob unit IDs are provided.
const TEST_REWARDED_UNIT = {
  ios: 'ca-app-pub-3940256099942544/1712485313',
  android: 'ca-app-pub-3940256099942544/5224354917',
}

const ENV = {
  rewarded: {
    ios: process.env.NEXT_PUBLIC_ADMOB_REWARDED_IOS,
    android: process.env.NEXT_PUBLIC_ADMOB_REWARDED_ANDROID,
  },
  revenueCat: {
    ios: process.env.NEXT_PUBLIC_REVENUECAT_IOS_KEY,
    android: process.env.NEXT_PUBLIC_REVENUECAT_ANDROID_KEY,
  },
}

export type RewardKind = 'faith' | 'boost'

interface MonetizationState {
  native: boolean
  adsReady: boolean
  storeReady: boolean
  supporter: boolean
  busy: 'ad' | 'interstitial' | 'purchase' | 'restore' | null
  lastRewardAt: number
  price: string | null
}

const platform = (): 'ios' | 'android' | 'web' => {
  const p = Capacitor.getPlatform()
  return p === 'ios' || p === 'android' ? p : 'web'
}

const readNumber = (key: string) => {
  if (typeof window === 'undefined') return 0
  return Number(window.localStorage.getItem(key)) || 0
}

let snapshot: MonetizationState = {
  native: false,
  adsReady: false,
  storeReady: false,
  supporter: false,
  busy: null,
  lastRewardAt: 0,
  price: null,
}
const listeners = new Set<() => void>()
let initialized = false
let supporterPackage: unknown = null
let interstitial: ReturnType<typeof createInterstitialController> | null = null

/** Called only after an explicit restart from game over; never on startup or a timer. */
export async function interstitialAtGameOver() {
  return
}

function update(patch: Partial<MonetizationState>) {
  snapshot = { ...snapshot, ...patch }
  listeners.forEach((l) => l())
}

export function isSupporter() {
  return snapshot.supporter
}

export function useMonetization() {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l)
      return () => listeners.delete(l)
    },
    () => snapshot,
    () => snapshot,
  )
}

function setSupporter(value: boolean) {
  if (value === snapshot.supporter) return
  window.localStorage.setItem(SUPPORTER_CACHE_KEY, value ? '1' : '0')
  update({ supporter: value })
}

async function initStore() {
  return
}

export function initMonetization() {
  if (initialized || typeof window === 'undefined') return
  initialized = true
  const native = Capacitor.isNativePlatform()
  update({
    native,
    lastRewardAt: readNumber(LAST_REWARD_KEY),
    supporter: native && window.localStorage.getItem(SUPPORTER_CACHE_KEY) === '1',
  })
  // Paid app, no ads: gifts are included and no ad SDK is initialized.
  update({ adsReady: false, supporter: true })
}

function applyReward(kind: RewardKind) {
  const now = Date.now()
  window.localStorage.setItem(LAST_REWARD_KEY, String(now))
  update({ lastRewardAt: now })
  if (kind === 'faith') {
    const amount = rewardFaithAmount()
    grantFaith(amount)
    say(`A gift from the heavens: +${amount} faith.`, 'good')
  } else {
    grantBoost(BOOST_SECONDS)
    say('Your followers pray with doubled fervor for 10 minutes.', 'good')
  }
  sfx('objective')
}

export function rewardFaithAmount() {
  return Math.round(Math.max(50, state.faithRate * 90) / 5) * 5
}

export async function claimReward(kind: RewardKind) {
  if (snapshot.busy) return
  if (Date.now() - snapshot.lastRewardAt < AD_COOLDOWN_MS) return

  applyReward(kind)
}

export async function buySupporterPack() {
  return
}

export async function restorePurchases() {
  return
}
