import { Hero } from './components/blocks/Hero'
import { Services } from './components/blocks/Services'
import { WhyRocio } from './components/blocks/WhyRocio'
import { Portfolio } from './components/blocks/Portfolio'
import { Process } from './components/blocks/Process'
import { Testimonials } from './components/blocks/Testimonials'
import { FAQ } from './components/blocks/FAQ'
import { CTA } from './components/blocks/CTA'
import { PrivateConcierge } from './components/concierge/PrivateConcierge'

export const metadata = {
  title: 'Professional Portraits | Rocio Photography Studio',
  description: 'Executive headshots, corporate portraits, and women empowerment photography sessions. Elevate your professional image.',
  keywords: 'professional headshots, executive portraits, corporate photography, women empowerment, LinkedIn photos'
}

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <WhyRocio />
      <Portfolio />
      <Process />
      <Testimonials />
      <FAQ />
      <CTA />
      <PrivateConcierge />
    </>
  )
}
