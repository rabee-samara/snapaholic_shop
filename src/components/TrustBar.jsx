import { ShieldCheck, Truck, Banknote, MessageCircle } from 'lucide-react'
// Cognitive Load: exactly 4 simple icon + 2-line items.
const items = [
  [ShieldCheck, '100% Authentic', 'Guaranteed genuine'],
  [Truck, 'Fast Delivery', '2–5 days across Lebanon'],
  [Banknote, 'Cash on Delivery', 'Pay when you receive'],
  [MessageCircle, 'Beauty Support', 'Advice whenever you need it'],
]
export default function TrustBar() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-6">
      <ul className="grid grid-cols-2 gap-4 border-y border-sun py-5 md:grid-cols-4">
        {items.map(([Icon, title, sub]) => (
          <li key={title} className="flex items-center gap-3">
            <Icon size={28} className="shrink-0 text-ink" aria-hidden />
            <div><b className="block leading-tight">{title}</b><span className="text-sm text-ink/70">{sub}</span></div>
          </li>
        ))}
      </ul>
    </section>
  )
}
