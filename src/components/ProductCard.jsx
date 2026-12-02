import { useState } from 'react'
import SmartImage from './SmartImage'
// Cognitive Load: only image, brand, name, price, ONE button. Von Restorff: the yellow SALE badge is the only coloured item.
export default function ProductCard({ brand, name, price, oldPrice, image, onAdd }) {
  const [added, setAdded] = useState(false)
  const add = () => { onAdd(); setAdded(true); setTimeout(() => setAdded(false), 1500) }
  return (
    <article className="flex flex-col gap-1.5">
      <div className="relative">
        {/* alt is empty on purpose: the name sits right below, so screen readers shouldn't read it twice */}
        <SmartImage src={image} className="aspect-[4/5] rounded-2xl" />
        {oldPrice > 0 && <span className="absolute left-3 top-3 rounded-full bg-sun px-3 py-1 text-sm font-bold text-ink">Sale</span>}
      </div>
      <p className="mt-2 text-sm text-ink/70">{brand}</p>
      <h3 className="line-clamp-2 min-h-[2.7em] font-medium leading-snug">{name}</h3>
      <p className="text-xl font-bold">${price}{oldPrice > 0 && <s className="ml-2 text-sm font-normal text-ink/60">${oldPrice}</s>}</p>
      <button onClick={add} className="mt-1 min-h-11 rounded-full border-2 border-ink font-bold hover:bg-ink hover:text-paper">{added ? 'Added ✓' : 'Add to bag'}</button>
    </article>
  )
}
