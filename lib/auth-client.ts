'use client'

// The static web and Capacitor builds store every world on the device.
// Better Auth cannot initialize on capacitor://localhost, and this export has
// no authentication server. A stable device session keeps saves available offline.
const deviceSession = {
  data: {
    user: {
      id: 'godlight-device',
      email: '',
      isAnonymous: true,
    },
  },
  isPending: false,
  error: null,
}

export function useSession() {
  return deviceSession
}

/** Device saves do not require an account or a network connection. */
export async function ensureGuest() {
  return deviceSession.data
}
