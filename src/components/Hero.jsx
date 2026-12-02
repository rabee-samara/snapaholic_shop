import SmartImage from './SmartImage'
// Aesthetic-Usability: calm palette, whitespace. Von Restorff + Fitts: ONE large yellow CTA.
export default function Hero() {
  return (
    <section className="bg-tint">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 md:grid-cols-2 md:py-20">
        <div>
          <h1 className="font-display text-4xl leading-tight md:text-6xl">Authentic beauty, delivered across Lebanon</h1>
          <p className="mt-4 max-w-md text-lg text-ink/80">Guaranteed genuine makeup, skincare, haircare and perfume, sourced direct from authorized distributors.</p>
          <a href="#shop" className="mt-8 inline-flex min-h-12 items-center rounded-full bg-sun px-8 font-bold text-ink hover:opacity-90">Shop now</a>
        </div>
        {/* eager: this is the first big image (LCP), so it must not be lazy */}
        <SmartImage
          src="/images/hero.jpg"
          alt="Makeup, skincare and perfume products arranged together"
          eager
          className="aspect-[4/3] rounded-3xl bg-paper ring-1 ring-ink/5"
        />
      </div>
    </section>
  )
}
