import React, { useState } from 'react';
import WinterFlurriesCanvas from './components/WinterFlurriesCanvas';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutBento from './components/AboutBento';
import SkillsShowcase from './components/SkillsShowcase';
import AiosSpotlight from './components/AiosSpotlight';
import ProjectsSection from './components/ProjectsSection';
import ExperienceSection from './components/ExperienceSection';
import EducationSection from './components/EducationSection';
import ContactSection from './components/ContactSection';

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [flurriesEnabled, setFlurriesEnabled] = useState(true);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#060913] text-[#F7F5F0]">
      <WinterFlurriesCanvas enabled={flurriesEnabled} />
      <Navbar
        flurriesEnabled={flurriesEnabled}
        onToggleFlurries={() => setFlurriesEnabled((v) => !v)}
      />

      <main className="relative z-10">
        <Hero />
        <AboutBento />
        <SkillsShowcase onSelectProject={setSelectedProject} />
        <AiosSpotlight />
        <ProjectsSection
          selectedProject={selectedProject}
          onSelectProject={setSelectedProject}
        />
        <ExperienceSection />
        <EducationSection />
      </main>

      <div className="relative z-10">
        <ContactSection />
      </div>
    </div>
  );
}
