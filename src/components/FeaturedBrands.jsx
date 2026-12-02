import SmartImage from './SmartImage'
// Hick: 8 featured brands + "browse all" instead of a 248-item list.
// Fix vs. original site: brands were plain text names; now each one is recognisable at a glance (logo).
const brands = [
  ['Huda Beauty', 'huda-beauty'],
  ['Charlotte Tilbury', 'charlotte-tilbury'],
  ['Tarte', 'tarte'],
  ['Mielle', 'mielle'],
  ['The Ordinary', 'the-ordinary'],
  ['Anastasia Beverly Hills', 'anastasia-beverly-hills'],
  ['Dior', 'dior'],
  ['Anua', 'anua'],
]
export default function FeaturedBrands() {
  return (
    <section className="bg-tint py-12">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="font-display text-3xl">Featured Brands</h2>
        <p className="mb-8 mt-1 text-ink/70">Sourced direct — never a grey-market seller</p>
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
          {brands.map(([name, slug]) => (
            <li key={slug}>
              <a href="#" className="group flex flex-col items-center gap-2 text-center text-sm">
                <SmartImage
                  src={`/images/${slug}.png`}
                  contain
                  className="aspect-[3/2] w-full rounded-2xl bg-paper transition group-hover:-translate-y-1"
                  fallback={<span className="font-display text-2xl">{name[0]}</span>}
                />
                {name}
              </a>
            </li>
          ))}
        </ul>
        <a href="#" className="mt-8 inline-flex min-h-12 items-center rounded-full border-2 border-ink px-8 font-bold hover:bg-ink hover:text-paper">Browse all 250 brands</a>
      </div>
    </section>
  )
}
