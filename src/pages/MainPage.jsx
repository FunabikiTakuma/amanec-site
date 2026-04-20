import SEO from '../components/SEO'
import Nav from '../components/Nav'
import Hero from '../components/Hero'
import Industries from '../components/Industries'
import Services from '../components/Services'
import Pricing from '../components/Pricing'
import Works from '../components/Works'
import News from '../components/News'
import About from '../components/About'
import Contact from '../components/Contact'
import Footer from '../components/Footer'

export default function MainPage() {
  return (
    <>
      <SEO path="/" />
      <Nav />
      <Hero />
      <Industries />
      <Services />
      <Pricing />
      <Works />
      <News />
      <About />
      <Contact />
      <Footer />
    </>
  )
}
