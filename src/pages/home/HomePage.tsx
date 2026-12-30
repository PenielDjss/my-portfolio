import { AboutSection } from "./sections/AboutSection"
import { BlogSection } from "./sections/BlogSection"
import { FaqSection } from "./sections/FaqSection"
import { FeaturesSection } from "./sections/FeaturesSection"
import { HeroSection } from "./sections/HeroSection"
import { PricingSection } from "./sections/PricingSection"
import { ServicesSection } from "./sections/ServicesSection"
import { TestimonialsSection } from "./sections/TestimonialsSection"
import { WorkSection } from "./sections/WorkSection"
import { usePageMeta } from "@/hooks/usePageMeta"

/** Page d'accueil — mêmes sections, dans le même ordre, que la page « Home » de Framer. */
export default function HomePage() {
  // Accueil : titre complet et description par défaut (voir `site.seo`)
  usePageMeta({})

  return (
    <>
      <HeroSection />
      <AboutSection />
      <FeaturesSection />
      <ServicesSection />
      <WorkSection />
      <TestimonialsSection />
      <BlogSection />
      <PricingSection />
      <FaqSection />
    </>
  )
}
