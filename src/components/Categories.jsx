import { Brush, Droplets, Scissors, SprayCan, Gem } from 'lucide-react'
import SmartImage from './SmartImage'
// Proximity + Similarity: five identical image cards = one group of "categories".
const cats = [
  [Brush, 'Makeup', 'makeup'],
  [Droplets, 'Skincare', 'skincare'],
  [Scissors, 'Haircare', 'haircare'],
  [SprayCan, 'Perfume', 'perfume'],
  [Gem, 'Limited Editions', 'limited-editions'],
]
export default function Categories() {
  return (
    <section id="categories" className="mx-auto max-w-6xl px-4 py-12">
      <h2 className="mb-6 font-display text-3xl">Shop by Category</h2>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
        {cats.map(([Icon, label, slug], i) => (
          <a key={slug} href="#shop" className={`group block ${i === 4 ? 'col-span-2 md:col-span-1' : ''}`}>
            <SmartImage
              src={`/images/${slug}.jpg`}
              className="aspect-square rounded-2xl transition group-hover:-translate-y-1"
              fallback={<Icon size={36} aria-hidden />}
            />
            <span className="mt-3 block text-center font-display text-lg">{label}</span>
          </a>
        ))}
      </div>
    </section>
  )
}
