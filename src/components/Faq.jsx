import { ChevronDown } from 'lucide-react'
// Cognitive Load: answers hidden until needed (accordion).
const faqs = [
  ['Are your products authentic?', 'Yes. Every product is 100% original, sourced directly from authorized distributors.'],
  ['What is your return policy?', 'Please see our Return & Refund page for the full policy.'], // TODO: paste the exact text from the original FAQ
  ['How long does delivery take?', 'Delivery takes 2–5 days anywhere in Lebanon for $5, with cash on delivery.'],
]
export default function Faq() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-12">
      <h2 className="mb-6 font-display text-3xl">Discover more in our FAQ</h2>
      {faqs.map(([q, a]) => (
        <details key={q} className="group border-b border-sun">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 font-medium [&::-webkit-details-marker]:hidden">
            {q}<ChevronDown size={20} className="shrink-0 transition group-open:rotate-180" aria-hidden />
          </summary>
          <p className="pb-4 text-ink/80">{a}</p>
        </details>
      ))}
    </section>
  )
}
