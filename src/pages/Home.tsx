import React, { useState } from 'react';
import { Navbar } from '../components/Navbar';
import { Hero } from '../components/Hero';
import { PlatformValue } from '../components/PlatformValue';
import { LearningJourney } from '../components/LearningJourney';
import { CodingPreview } from '../components/CodingPreview';
import { ProjectsPreview } from '../components/ProjectsPreview';
import { FinalCTA } from '../components/FinalCTA';
import { Footer } from '../components/Footer';
import { NoticeModal } from '../components/ui/NoticeModal';
import { PageMeta } from '../components/seo/PageMeta';

export const Home: React.FC = () => {
  const [modalState, setModalState] = useState<{
    isOpen: boolean;
    title: string;
    targetStep: string;
    description: string;
  }>({
    isOpen: false,
    title: '',
    targetStep: '',
    description: '',
  });

  const handleOpenNotice = (title: string, targetStep: string, description: string) => {
    setModalState({
      isOpen: true,
      title,
      targetStep,
      description,
    });
  };

  const handleCloseNotice = () => {
    setModalState((prev) => ({ ...prev, isOpen: false }));
  };

  return (
    <div className="min-h-screen bg-background text-slate-100 flex flex-col justify-between selection:bg-primary/30 selection:text-primary">
      <PageMeta
        title="Learn to Code — Structured Developer Curriculum"
        description="CODEPATH offers a structured path from programming fundamentals to job readiness. English and Tamil video tutorials, DSA, SQL, OOP, AI/ML, and more."
        ogTitle="CODEPATH — Become a Job-Ready Developer"
      />
      {/* Top Sticky Navigation */}
      <Navbar onOpenNotice={handleOpenNotice} />

      {/* Main Content Sections */}
      <main className="flex-grow">
        {/* Hero Section */}
        <Hero onOpenNotice={handleOpenNotice} />

        {/* Platform Value Pillars */}
        <PlatformValue onOpenNotice={handleOpenNotice} />

        {/* Learning Journey Pipeline */}
        <LearningJourney onOpenNotice={handleOpenNotice} />

        {/* Coding Environment Preview */}
        <CodingPreview onOpenNotice={handleOpenNotice} />

        {/* Real World Projects Preview */}
        <ProjectsPreview onOpenNotice={handleOpenNotice} />

        {/* High-Impact Final Call to Action */}
        <FinalCTA onOpenNotice={handleOpenNotice} />
      </main>

      {/* Global Developer Footer */}
      <Footer onOpenNotice={handleOpenNotice} />

      {/* Step Scope Notice Modal */}
      <NoticeModal
        isOpen={modalState.isOpen}
        onClose={handleCloseNotice}
        title={modalState.title}
        targetStep={modalState.targetStep}
        description={modalState.description}
      />
    </div>
  );
};

export default Home;
