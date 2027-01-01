import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Privacy Policy — Godlight',
  description: 'How Godlight collects, uses, and protects your information on the web and in the iOS and Android apps.',
}

const LAST_UPDATED = 'December 31, 2026'

type Section = { title: string; body: React.ReactNode }

const sections: Section[] = [
  {
    title: 'Who we are',
    body: (
      <p>
        Godlight is a god game you can play on the web at godlight.app and in our iOS and Android apps. This policy
        explains what information we collect when you play, why we collect it, and the choices you have.
      </p>
    ),
  },
  {
    title: 'Information we collect',
    body: (
      <ul>
        <li>
          <strong>Game saves.</strong> Godlight does not require an account. Your worlds and save slots are stored only on
          your device and are available offline.
        </li>
        <li>
          <strong>Usage analytics.</strong> The store apps do not use analytics or advertising tracking.
        </li>
        <li>
          <strong>On-device settings.</strong> The apps keep a few small values on your device, such as when you last claimed
          an optional gift, so the game can work offline.
        </li>
      </ul>
    ),
  },
  {
    title: 'Advertising',
    body: (
      <p>
        The web version of Godlight at godlight.app may show ads served by Google (Google AdSense). Google uses cookies, including the DoubleClick cookie, to serve ads based on your prior visits to this site or other websites. You can opt out of personalised advertising by visiting Google Ads Settings at <a className="text-sky-300 underline" href="https://www.google.com/settings/ads">https://www.google.com/settings/ads</a>, or opt out of a third-party vendor use of cookies for personalised advertising by visiting <a className="text-sky-300 underline" href="https://www.aboutads.info/choices">https://www.aboutads.info/choices</a>. The iOS and Android apps are a $2.99 paid download and do not include advertising SDKs,
        advertising identifiers, or tracking across other apps or websites.
      </p>
    ),
  },
  {
    title: 'Purchases (apps only)',
    body: (
      <p>
        The iOS and Android apps are sold as a $2.99 paid download through the Apple App Store and Google Play. Those stores
        handle payment. We never receive your card or payment details. The apps have no in-app purchases.
      </p>
    ),
  },
  {
    title: 'Notifications (apps only)',
    body: (
      <p>
        If you allow notifications, the app schedules a reminder on your device a few hours after you leave. These are created
        on your device, not sent from our servers, and you can turn them off at any time in your device settings.
      </p>
    ),
  },
  {
    title: 'How we use your information',
    body: (
      <ul>
        <li>To save your progress and let you continue on the same device.</li>
        <li>To provide optional gifts included with the game.</li>
        <li>To fix problems. The apps do not use ads or advertising tracking.</li>
      </ul>
    ),
  },
  {
    title: 'Sharing',
    body: (
      <p>
        We do not sell your personal information. We only rely on the platform providers that deliver the game: Cloudflare Pages (web hosting) and Apple and Google (app stores and the $2.99 paid download). The iOS and Android apps store game saves only on your device and do not send personal data to our servers. We may also disclose information if the law requires it.
      </p>
    ),
  },
  {
    title: 'Keeping and deleting your data',
    body: (
      <p>
        Your saves remain on your device until you delete them. You can delete individual save slots in Chronicles. Deleting
        the app or clearing this website’s data removes the game data stored there. If you have questions about data from an
        earlier version of Godlight, contact us using the details below.
      </p>
    ),
  },
  {
    title: 'Children',
    body: (
      <p>
        Godlight is not directed at children under 13, and we do not knowingly collect personal information from them. If you
        believe a child has given us personal information, contact us and we will delete it.
      </p>
    ),
  },
  {
    title: 'Security',
    body: (
      <p>
        The website is served over encrypted HTTPS connections, and the apps store game data on your device. No system is perfectly secure, but we take
        reasonable steps to protect your information.
      </p>
    ),
  },
  {
    title: 'Changes to this policy',
    body: (
      <p>
        We may update this policy as the game changes. When we do, we will change the date at the top of this page.
      </p>
    ),
  },
  {
    title: 'Contact',
    body: (
      <p>
  For privacy questions or to delete your data, email us at{' '}
  <a href="mailto:info@level29ent.com" className="underline underline-offset-4 hover:opacity-80">
  info@level29ent.com
  </a>{' '}
  or visit{' '}
  <a
  href="https://level29ent.com"
  target="_blank"
  rel="noopener noreferrer"
  className="underline underline-offset-4 hover:opacity-80"
  >
  level29ent.com
  </a>
  .
  </p>
    ),
  },
]

export default function PrivacyPage() {
  return (
    <main className="min-h-dvh bg-[#060817] px-6 py-16 text-[#f4ecd8]">
      <article className="mx-auto max-w-2xl">
        <Link
          href="/"
          className="text-sm text-[#f5c451] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5c451]"
        >
          ← Back to Godlight
        </Link>
        <header className="mt-8 border-b border-[#f4ecd8]/10 pb-8">
          <p className="font-display text-xs uppercase tracking-[0.4em] text-[#f5c451]/80">Godlight</p>
          <h1 className="font-display mt-3 text-balance text-4xl font-semibold sm:text-5xl">Privacy Policy</h1>
          <p className="mt-3 text-sm text-[#f4ecd8]/55">Last updated {LAST_UPDATED}</p>
        </header>
        <div className="flex flex-col gap-10 py-10">
          {sections.map((section) => (
            <section key={section.title} className="flex flex-col gap-3">
              <h2 className="font-display text-xl font-semibold text-[#f5c451]">{section.title}</h2>
              <div className="flex flex-col gap-3 text-pretty text-[15px] leading-relaxed text-[#f4ecd8]/80 [&_a]:text-[#f5c451] [&_a]:underline [&_a]:underline-offset-4 [&_li]:pl-1 [&_strong]:font-semibold [&_strong]:text-[#f4ecd8] [&_ul]:flex [&_ul]:list-disc [&_ul]:flex-col [&_ul]:gap-2 [&_ul]:pl-5">
                {section.body}
              </div>
            </section>
          ))}
        </div>
      </article>
    </main>
  )
}
