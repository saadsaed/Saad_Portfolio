import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { HeroSection } from '@/components/sections/HeroSection'
import { AboutSection } from '@/components/sections/AboutSection'
import { ServicesSection } from '@/components/sections/ServicesSection'
import { SkillsSection } from '@/components/sections/SkillsSection'
import { WorkflowSection } from '@/components/sections/WorkflowSection'
import { ProjectsSection } from '@/components/sections/ProjectsSection'
import { ResultsSection } from '@/components/sections/ResultsSection'
import { TimelineSection } from '@/components/sections/TimelineSection'
import { ContactSection } from '@/components/sections/ContactSection'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <SkillsSection />
        <WorkflowSection />
        <ProjectsSection />
        <ResultsSection />
        <TimelineSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
