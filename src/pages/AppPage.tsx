import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { DashboardNavbar } from '../components/dashboard/DashboardNavbar';
import { WelcomeCard } from '../components/dashboard/WelcomeCard';
import { StatCard } from '../components/dashboard/StatCard';
import { ContinueLearning } from '../components/dashboard/ContinueLearning';
import { LearningOverview } from '../components/dashboard/LearningOverview';
import { ChallengeCard } from '../components/dashboard/ChallengeCard';
import { RecentActivity } from '../components/dashboard/RecentActivity';
import { NextStepCard } from '../components/dashboard/NextStepCard';
import { QuickAccess } from '../components/dashboard/QuickAccess';
import { DashboardFooter } from '../components/dashboard/DashboardFooter';
import { NoticeModal } from '../components/ui/NoticeModal';

import {
  initialDashboardStats,
  initialLearningTracks,
  todaysChallenge,
  nextStepRecommendation,
} from '../data/dashboardData';
import type { LearningTrack, QuickAccessItem } from '../types/dashboard';

export const AppPage: React.FC = () => {
  const { user } = useAuth();

  // State for roadmap step notice modal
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

  // Derive user display name
  const fullName = user?.user_metadata?.full_name || '';
  const email = user?.email || 'developer@codepath.dev';
  const displayName = fullName || email.split('@')[0];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between selection:bg-indigo-500/30 selection:text-indigo-200 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-indigo-600/10 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[500px] h-[500px] bg-cyan-500/8 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute bottom-20 left-10 w-[400px] h-[400px] bg-emerald-500/8 blur-[130px] rounded-full pointer-events-none" />

      {/* Authenticated Dashboard Top Navigation */}
      <DashboardNavbar onOpenNotice={handleOpenNotice} />

      {/* Main Dashboard Layout */}
      <main className="flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8 relative z-10">
        
        {/* 1. Welcome Card Banner */}
        <WelcomeCard
          displayName={displayName}
          onContinueLearning={() =>
            handleOpenNotice(
              'Course Modules & Curriculum',
              'Step 5: Course Modules',
              'The structured curriculum engine, interactive lessons, and video walkthroughs will be implemented in Step 5.'
            )
          }
        />

        {/* 2. Four Quick Statistics Cards */}
        <StatCard stats={initialDashboardStats} />

        {/* 3. Main Dashboard 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column (7 cols): Continue Learning, Challenge, Recent Activity */}
          <div className="lg:col-span-7 space-y-8">
            <ContinueLearning
              onStartLearning={() =>
                handleOpenNotice(
                  'Programming Basics Module',
                  'Step 5: Course Modules',
                  'Programming Basics interactive lesson player and exercises will unlock in Step 5.'
                )
              }
            />

            <ChallengeCard
              challenge={todaysChallenge}
              onSolveChallenge={() =>
                handleOpenNotice(
                  "Today's Challenge: Two Sum",
                  'Step 6+: Coding System',
                  'The in-browser Monaco Editor, Judge0 code execution engine, and test runner are scheduled for Step 6+.'
                )
              }
            />

            <RecentActivity />
          </div>

          {/* Right Column (5 cols): Learning Tracks Overview, Next Step Recommendation */}
          <div className="lg:col-span-5 space-y-8">
            <LearningOverview
              tracks={initialLearningTracks}
              onSelectTrack={(track: LearningTrack) =>
                handleOpenNotice(
                  `${track.title} Track`,
                  'Step 5: Course Modules',
                  `The ${track.title} comprehensive curriculum and problem roadmap are part of Step 5.`
                )
              }
            />

            <NextStepCard
              recommendation={nextStepRecommendation}
              onAction={() =>
                handleOpenNotice(
                  'Programming Basics Curriculum',
                  'Step 5: Course Modules',
                  'Programming Basics is the recommended starting point and will unlock in Step 5.'
                )
              }
            />
          </div>

        </div>

        {/* 4. Quick Access 4-Card Section */}
        <QuickAccess
          onQuickAccessClick={(item: QuickAccessItem) =>
            handleOpenNotice(item.title, item.targetStep, item.stepDescription)
          }
        />

      </main>

      {/* Global Dashboard Footer */}
      <DashboardFooter />

      {/* Roadmap Scope Notice Modal */}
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

export default AppPage;
