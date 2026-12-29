import Hero from "@/components/Hero"
import About from "@/components/About"
import Services from "@/components/Services"
import Projects from "@/components/Projects"
import DigitalProducts from "@/components/DigitalProducts"
import DevelopmentProcess from "@/components/DevelopmentProcess"
import ContactEnquiry from "@/components/ContactEnquiry"
import { TechMarquee } from "@/components/motion/MotionPrimitives"

export default function HomePage() {
  return (
    <main id="main" className="relative overflow-x-clip">
      <Hero />
      <TechMarquee />
      <About />
      <Services />
      <Projects />
      <DigitalProducts />
      <DevelopmentProcess />
      <ContactEnquiry />
    </main>
  )
}
