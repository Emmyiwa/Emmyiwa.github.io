import React from 'react';
import { Hero } from '@/components/Hero';
import { ProjectsSection } from '@/components/ProjectsSection';
import { Capabilities } from '@/components/Capabilities';
import { About } from '@/components/About';
import { Contact } from '@/components/Contact';

export default function HomePage() {
  return (
    <>
      <Hero />
      <ProjectsSection />
      <Capabilities />
      <About />
      <Contact />
    </>
  );
}
