import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Support — Godlight',
  description: 'Get help with Godlight: saves, accounts, purchases, controls, and how to contact Level 29 Entertainment.',
}

const SUPPORT_EMAIL = 'info@level29ent.com'

type Faq = { question: string; answer: React.ReactNode }

const faqs: Faq[] = [
  {
    question: 'How do I play?',
    answer: (
      <p>
        Drag the planet to spin it and pinch or scroll to zoom. Pick a power or building from the toolbar, then press and hold
        on land to use it. On a keyboard, keys 1–8 switch tools. Keep your followers happy to earn faith and advance through the
        ages.
      </p>
    ),
  },
  {
    question: 'Where are my saves?',
    answer: (
      <p>
        Your progress is saved on this device and is available offline. Choose “Continue on this device” on the title screen to resume. Open Chronicles to save, load, or delete individual save slots. Saves do not transfer automatically between devices.
      </p>
    ),
  },
  {
    question: 'How do I get gifts?',
    answer: (
      <p>
        All gifts are included with the game. Open Heavenly Gifts during play to claim one. There are no ads or in-app purchases.
      </p>
    ),
  },
  {
    question: 'How do I get a refund?',
    answer: (
      <p>
        Purchases are handled by the App Store and Google Play, so refunds are requested through them:{' '}
        <a href="https://reportaproblem.apple.com" target="_blank" rel="noopener noreferrer">
          Apple
        </a>{' '}
        or{' '}
        <a href="https://support.google.com/googleplay/answer/2479637" target="_blank" rel="noopener noreferrer">
          Google Play
        </a>
        .
      </p>
    ),
  },
  {
    question: 'Why can’t I claim a gift?',
    answer: (
      <p>
        Gifts have a cooldown after each claim. The Heavenly Gifts menu shows how long remains before you can claim another.
      </p>
    ),
  },
  {
    question: 'How do I delete my saved worlds?',
    answer: (
      <p>
        Open Chronicles and delete the save slots you no longer want. To remove all game data, delete the app or clear this website’s data in your browser. Godlight does not require an account.
      </p>
    ),
  },
  {
    question: 'The game is slow or stutters.',
    answer: (
      <p>
        Close other apps and make sure your device is up to date. On the web, use a current version of Chrome, Safari, Edge,
        or Firefox. If the problem continues, email us your device and browser so we can look into it.
      </p>
    ),
  },
]

export default function SupportPage() {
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
          <h1 className="font-display mt-3 text-balance text-4xl font-semibold sm:text-5xl">Support</h1>
          <p className="mt-3 text-pretty text-[15px] leading-relaxed text-[#f4ecd8]/70">
            Godlight is a god game by Level 29 Entertainment. Shape a living planet, guide your followers, and grow their faith
            from the first village to a thriving world.
          </p>
        </header>

        <section
          aria-labelledby="contact-heading"
          className="mt-10 flex flex-col gap-3 rounded-2xl border border-[#f5c451]/25 bg-[#f5c451]/[0.06] p-6"
        >
          <h2 id="contact-heading" className="font-display text-xl font-semibold text-[#f5c451]">
            Need help?
          </h2>
          <p className="text-pretty text-[15px] leading-relaxed text-[#f4ecd8]/80">
            Email us and we will get back to you in a timely manner. Please include your device model and a short
            description of the problem.
          </p>
          <a
            href={`mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent('Godlight support')}`}
            className="mt-1 inline-flex w-fit items-center rounded-full bg-[#f5c451] px-5 py-2.5 text-sm font-semibold text-[#060817] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5c451]"
          >
            {SUPPORT_EMAIL}
          </a>
        </section>

        <section aria-labelledby="faq-heading" className="flex flex-col gap-8 py-10">
          <h2 id="faq-heading" className="font-display text-2xl font-semibold">
            Frequently asked questions
          </h2>
          {faqs.map((faq) => (
            <div key={faq.question} className="flex flex-col gap-2">
              <h3 className="font-display text-lg font-semibold text-[#f5c451]">{faq.question}</h3>
              <div className="text-pretty text-[15px] leading-relaxed text-[#f4ecd8]/80 [&_a]:text-[#f5c451] [&_a]:underline [&_a]:underline-offset-4">
                {faq.answer}
              </div>
            </div>
          ))}
        </section>

        <footer className="flex flex-wrap gap-x-6 gap-y-2 border-t border-[#f4ecd8]/10 pt-8 text-sm text-[#f4ecd8]/55">
          <Link href="/privacy" className="underline underline-offset-4 hover:text-[#f4ecd8]/80">
            Privacy Policy
          </Link>
          <a
            href="https://level29ent.com"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4 hover:text-[#f4ecd8]/80"
          >
            Level 29 Entertainment
          </a>
        </footer>
      </article>
    </main>
  )
}
