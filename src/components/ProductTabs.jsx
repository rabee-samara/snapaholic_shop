import { useState } from 'react'
import ProductCard from './ProductCard'
// Miller: 5 repeated sections merged into 1 tabbed section, 4 cards per row.
const data = {
  'Best Sellers': [
    ['Tarte', 'Shape Tape Concealer', 40, 0, '/images/tarte-shape-tape.jpg'],
    ['Mielle', 'Rosemary Mint Scalp & Hair Strengthening Oil', 18, 0, '/images/mielle-rosemary-oil.jpg'],
    ['Celimax', 'The Vita A Retinal Shot Tightening Booster', 23, 0, '/images/celimax-vita-a.jpg'],
    ['Huda Beauty', 'Easy Bake Loose Baking & Setting Powder', 60, 0, '/images/huda-easy-bake.jpg'],
  ],
  'New Arrivals': [
    ['Dior', 'Miss Dior Blooming Bouquet Eau de Toilette', 180, 0, '/images/miss-dior-blooming-bouquet.jpg'],
    ['Anua', 'PDRN Glow Collagen Facial Spray', 29, 0, '/images/anua-pdrn-spray.jpg'],
    ['Dior', 'Addict Lip Maximizer', 50, 0, '/images/dior-lip-maximizer.jpg'],
    ['Quimika', 'Nail Hardener', 20, 25, '/images/quimika-nail-hardener.jpg'],
  ],
}
export default function ProductTabs({ onAdd }) {
  const tabs = Object.keys(data)
  const [active, setActive] = useState(tabs[0])
  return (
    <section id="shop" className="mx-auto max-w-6xl px-4 py-12">
      <h2 className="font-display text-3xl">Best Sellers &amp; New Arrivals</h2>
      <p className="mb-6 mt-1 text-ink/70">A few things worth your money this week.</p>
      <div role="tablist" className="mb-6 flex gap-2">
        {tabs.map((t) => (
          <button key={t} role="tab" aria-selected={active === t} onClick={() => setActive(t)}
            className={`min-h-11 rounded-full border-2 px-5 font-medium ${active === t ? 'border-ink bg-ink text-paper' : 'border-sun hover:border-ink'}`}>{t}</button>
        ))}
      </div>
      <div role="tabpanel" className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
        {data[active].map(([brand, name, price, oldPrice, image]) => (
          <ProductCard key={name} {...{ brand, name, price, oldPrice, image, onAdd }} />
        ))}
      </div>
    </section>
  )
}
