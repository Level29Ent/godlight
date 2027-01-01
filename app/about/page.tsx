import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'About Godlight — Level 29',
  description:
    'About Godlight, a god game from Level 29 Entertainment: how it works, sunlight, rain and lightning, followers and faith, and how to contact us.',
}

const SECTIONS: { title: string; body: React.ReactNode }[] = [
  {
    title: 'About the game',
    body: (
      <p>
        Godlight is a god game from Level 29 Entertainment. You tend a tiny world of devoted followers on a beautiful 3D planet. Warm them with sunlight, nourish their crops with rain, and, when they need a reminder of who is in charge, wield lightning. The game is free to play in your browser at godlight.app, and it is also available as a $2.99 paid download for iOS and Android.
      </p>
    ),
  },
  {
    title: 'How it works',
    body: (
      <p>
        Drag the planet to spin it and pinch or scroll to zoom. Pick a power or building from the toolbar, then press and hold on land to use it. On a keyboard, keys 1 to 8 switch tools. Your followers gather, farm, and build as you bless them, and keeping them happy earns you faith, which advances your world through the ages.
      </p>
    ),
  },
  {
    title: 'Sunlight, rain, and lightning',
    body: (
      <p>
        Sunlight blesses your followers and warms the land. Rain nourishes their crops so they can grow and thrive. Lightning is the smiting hand of a god: use it to punish the faithless or to clear what stands in your way. Each power shapes the little world and the people who live on it.
      </p>
    ),
  },
  {
    title: 'Followers and faith',
    body: (
      <p>
        Your followers live, work, and worship on your planet. Keep them happy and their faith in you grows, unlocking new ages and new powers. Neglect them, and they will suffer. Your choices decide whether your world flourishes or falls.
      </p>
    ),
  },
  {
    title: 'Saves',
    body: (
      <p>
        Your progress is saved to your account in the cloud. Open Chronicles, the save menu, to load, rename, or create save slots. Sign up with an email and password to keep your saves when you switch devices. Guest progress stays on the device you started on.
      </p>
    ),
  },
  {
    title: 'About Level 29',
    body: (
      <p>
        Level 29 Entertainment is a Houston-based creative production company, and Level 29 Games is its games division. We design and publish original games that you can play free in your browser, including Blood in the Bayou, Godlight, Jester Rush, La Familia: Level 29, Dojo of the Three Hands, Crescent City Kingpin, and Level 29 Boot Camp. Find them all at level29ent.com/beta/.
      </p>
    ),
  },
  {
    title: 'Contact',
    body: (
      <p>
        For questions about Godlight, email{' '}
        <a className="text-sky-300 underline" href="mailto:info@level29ent.com">
          info@level29ent.com
        </a>{' '}
        or visit the Support page. For more about Level 29 Entertainment, visit level29ent.com.
      </p>
    ),
  },
  {
    title: 'Privacy',
    body: (
      <p>
        The web version of Godlight may show ads served by Google. Read the full{' '}
        <Link className="text-sky-300 underline" href="/privacy">
          Privacy Policy
        </Link>{' '}
        for details about cookies and advertising, and about how the game handles your data. The paid iOS and Android apps are ad-free.
      </p>
    ),
  },
]

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#060817] text-[#f4ecd8]">
      <div className="mx-auto max-w-3xl px-5 py-12">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#f5c451]">Level 29 · Godlight</p>
        <h1 className="mt-2 text-3xl font-bold">About Godlight</h1>
        <p className="mt-3 text-[#f4ecd8]/70">
          A god game from Level 29 Entertainment. Tend a tiny world of devoted followers, warm them with sunlight, nourish their crops with rain, and wield lightning.
        </p>
        <div className="mt-8 space-y-4">
          {SECTIONS.map((section) => (
            <section key={section.title} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
              <h2 className="text-xl font-semibold">{section.title}</h2>
              <div className="mt-2 space-y-2 text-[#f4ecd8]/80">{section.body}</div>
            </section>
          ))}
        </div>
        <footer className="mt-10 border-t border-white/10 pt-6 text-sm text-[#f4ecd8]/60">
          <nav className="flex flex-wrap gap-5">
            <Link className="text-sky-300 underline" href="/">
              ← Back to Godlight
            </Link>
            <Link className="text-sky-300 underline" href="/privacy">
              Privacy Policy
            </Link>
            <Link className="text-sky-300 underline" href="/support">
              Support
            </Link>
          </nav>
          <p className="mt-3">Questions about Godlight? Email info@level29ent.com. Operated by Level 29 Entertainment, Houston, TX.</p>
        </footer>
      </div>
    </main>
  )
}
