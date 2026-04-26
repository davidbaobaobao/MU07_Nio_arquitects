import Nav from '@/components/Nav'
import Hero from '@/components/Hero'
import Manifesto from '@/components/Manifesto'
import Work from '@/components/Work'
import Process from '@/components/Process'
import Studio from '@/components/Studio'
import Press from '@/components/Press'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Manifesto />
        <Work />
        <Process />
        <Studio />
        <Press />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
