import { useState } from 'react'
import AnnouncementBar from './components/AnnouncementBar'
import Header from './components/Header'
import Hero from './components/Hero'
import TrustBar from './components/TrustBar'
import Categories from './components/Categories'
import ProductTabs from './components/ProductTabs'
import FeaturedBrands from './components/FeaturedBrands'
import Faq from './components/Faq'
import Footer from './components/Footer'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <AnnouncementBar />
      <Header count={count} />
      <main>
        <Hero />
        <TrustBar />
        <Categories />
        <ProductTabs onAdd={() => setCount((c) => c + 1)} />
        <FeaturedBrands />
        <Faq />
      </main>
      <Footer />
    </>
  )
}

export default App
