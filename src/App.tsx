import Navbar from './components/Navbar'
import Footer from './components/Footer'
import SectionDivider from './components/SectionDivider'
import Hero from './sections/Hero'
import WhoWeAre from './sections/about/WhoWeAre'
import EvolvingPractice from './sections/about/EvolvingPractice'
import WhatWeDo from './sections/about/WhatWeDo'
import ValuesMaking from './sections/values/ValuesMaking'
import MissionValues from './sections/values/MissionValues'
import ResearchApproach from './sections/values/ResearchApproach'
import ProjectsIndex from './sections/projects/ProjectsIndex'
import ProjectSection from './sections/projects/ProjectSection'
import Recognition from './sections/recognition/Recognition'
import { projects } from './data/projects'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />

        <SectionDivider id="about" number="1.0" title="About" image="/images/about-divider.jpg" />
        <WhoWeAre />
        <EvolvingPractice />
        <WhatWeDo />

        <SectionDivider
          id="values"
          number="2.0"
          title="Values & Making"
          image="/images/values-divider.jpg"
        />
        <ValuesMaking />
        <MissionValues />
        <ResearchApproach />

        <SectionDivider
          id="projects"
          number="3.0"
          title="Projects"
          image="/images/projects-divider.jpg"
        />
        <ProjectsIndex />
        {projects.map((p, i) => (
          <ProjectSection key={p.id} project={p} flip={i % 2 === 1} />
        ))}

        <SectionDivider
          id="recognition"
          number="4.0"
          title="Recognition"
          image="/images/recognition-divider.jpg"
        />
        <Recognition />
      </main>
      <Footer />
    </>
  )
}
