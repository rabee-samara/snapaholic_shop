// Hick: no 200-country selector. Delivery area + currency stated plainly.
const links = ['Contact Us', 'Shipping Info', 'Privacy Policy', 'Terms of Service', 'Return & Refund']
export default function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="flex flex-wrap items-center justify-between gap-6 border-b border-paper/20 pb-10">
          <div>
            <h2 className="font-display text-2xl">Join Our Newsletter</h2>
            <p className="mt-1 text-paper/80">Sign up to our newsletter and receive latest offers and updates.</p>
          </div>
          <form onSubmit={(e) => e.preventDefault()} className="flex flex-wrap gap-2">
            <input type="email" required placeholder="Your email" aria-label="Email" className="min-h-12 w-64 rounded-full bg-paper px-5 text-ink" />
            <button className="min-h-12 rounded-full bg-sun px-6 font-bold text-ink hover:opacity-90">Subscribe</button>
          </form>
        </div>
        <div className="grid gap-8 py-10 md:grid-cols-2">
          <div><p className="font-display text-xl">Snapaholicshop</p><p className="mt-2 text-paper/80">We deliver within Lebanon only. All prices are in USD ($).</p></div>
          <ul>{links.map((l) => <li key={l}><a href="#" className="block py-1.5 text-paper/80 hover:text-white">{l}</a></li>)}</ul>
        </div>
      </div>
    </footer>
  )
}
