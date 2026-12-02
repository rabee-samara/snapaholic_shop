import { useState } from 'react'
import { Search, User, ShoppingBag, Menu, X } from 'lucide-react'
import logo from '../assets/logo.png'

// Fixes: nested mega-menu -> 6 flat links. Hick: only 6 links. Serial Position: Makeup first, SALE last. Jakob: logo left, search centre, account+bag right.
const links = ['Makeup', 'Skincare', 'Haircare', 'Perfume', 'Brands', 'SALE']

export default function Header({ count }) {
  const [open, setOpen] = useState(false)
  const btn = 'relative grid min-h-11 min-w-11 place-items-center rounded-full hover:bg-tint' // Fitts: 44px targets
  return (
    <header className="sticky top-0 z-40 border-b border-sun bg-paper">
      <div className="mx-auto grid max-w-6xl grid-cols-[1fr_auto] items-center gap-3 px-4 py-3 md:grid-cols-[auto_1fr_auto] md:gap-6">
        <a href="#" aria-label="Snapaholic Shop home"><img src={logo} alt="Snapaholic Shop – Cosmetics & Skin Care" className="h-10 w-auto md:h-12" /></a>
        <label className="order-3 col-span-2 flex min-h-11 items-center gap-2 rounded-full bg-tint px-4 md:order-none md:col-span-1 md:mx-auto md:w-full md:max-w-lg">
          <Search size={20} aria-hidden />
          <input type="search" placeholder="Search products or brands" aria-label="Search products or brands" className="h-11 w-full bg-transparent outline-none placeholder:text-ink/60" />
        </label>
        <div className="order-2 flex items-center md:order-none">
          <a href="#" aria-label="Account" className={btn}><User size={22} /></a>
          <a href="#" aria-label={`Bag, ${count} items`} className={btn}>
            <ShoppingBag size={22} />
            {count > 0 && <span className="absolute right-0 top-0 grid h-5 min-w-5 place-items-center rounded-full bg-sun px-1 text-xs font-bold text-ink">{count}</span>}
          </a>
          <button onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open} className={`${btn} md:hidden`}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      <nav className={`${open ? 'block' : 'hidden'} border-t border-sun md:block`}>
        <ul className="mx-auto flex max-w-6xl flex-col px-4 md:flex-row md:justify-center md:gap-2">
          {links.map((l) => (
            <li key={l}>
              <a href={l === 'SALE' ? '#shop' : '#categories'} className={`flex min-h-11 items-center rounded-full px-5 ${l === 'SALE' ? 'bg-sun font-bold' : 'font-medium hover:bg-tint'}`}>{l}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
