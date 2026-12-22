import React from 'react';
import {
  ArrowRight,
  BookOpen,
  Compass,
  FolderKanban,
  BarChart3,
  MessageSquareText,
  GraduationCap,
} from 'lucide-react';
import { ASSETS } from '../data/seedData';
import { AppPage } from '../types';
import { BrandMark } from '../components/BrandMark';

interface LandingPageProps {
  isAuthenticated: boolean;
  onGetStarted: () => void;
  onNavigateWorkspace: (page: AppPage) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  isAuthenticated,
  onGetStarted,
  onNavigateWorkspace,
}) => {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9FC] text-[#28243A] flex flex-col">
      {/* Top Bar Contract: Brand wordmark — 4 concise links — 1 primary CTA */}
      <header className="sticky top-0 z-40 bg-[#FAF9FC]/92 backdrop-blur-md border-b border-[#E7E3F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          <BrandMark onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} />

          <nav
            aria-label="Landing Navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5E5873]"
          >
            <button
              type="button"
              onClick={() => scrollToSection('features')}
              className="hover:text-[#28243A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Features
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('how-it-works')}
              className="hover:text-[#28243A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              How It Works
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('testimonials')}
              className="hover:text-[#28243A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Student Voices
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('project-scope')}
              className="hover:text-[#28243A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Academic Scope
            </button>
          </nav>

          <div className="shrink-0">
            <button
              type="button"
              onClick={onGetStarted}
              className="px-5 py-2.5 rounded-xl bg-[#28243A] text-white text-sm font-semibold hover:bg-[#383250] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isAuthenticated ? 'Open Workspace' : 'Get Started'}
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-10 lg:pt-16 lg:pb-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-sm font-medium text-[#B42375] mb-3">
                Student Success & Career-Readiness Workspace
              </p>
              <h1
                className="font-display font-bold tracking-tight text-[#28243A] leading-[1.12] text-balance"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)' }}
              >
                Learn Smarter. Grow Faster. Get Career Ready.
              </h1>
              <p className="mt-5 text-base sm:text-lg text-[#5E5873] leading-relaxed max-w-xl">
                EduMate AI brings university coursework, skill-gap diagnostics, interactive career
                roadmaps, project portfolio evidence, and Gemini-powered mentoring into one
                connected platform.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onGetStarted}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#F98AC7] text-[#28243A] text-sm font-bold hover:bg-[#f474bb] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{isAuthenticated ? 'Enter Dashboard' : 'Get Started'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('features')}
                  className="inline-flex items-center px-6 py-3 rounded-xl bg-white border border-[#E7E3F0] text-[#28243A] text-sm font-semibold hover:bg-[#FFF0F7] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Explore Features
                </button>
              </div>

              <div className="mt-8 pt-6 border-t border-[#E7E3F0] flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm text-[#5E5873]">
                <span>KIET Deemed to be University</span>
                <span aria-hidden="true">·</span>
                <span>MCA (AI Fundamentals)</span>
                <span aria-hidden="true">·</span>
                <span>Guides: Mr. Aravind Reddy & Dr. Neelam Rawat</span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[280px] lg:min-h-[420px] rounded-2xl overflow-hidden border border-[#E7E3F0] bg-[#EEE9FF]">
                <img
                  src={ASSETS.heroWorkspace}
                  alt="University computer science student analyzing learning pathways and projects on a laptop"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-[#28243A]/85 via-[#28243A]/40 to-transparent text-white">
                  <p className="text-xs text-[#FFF0F7] font-medium">
                    Connected Academic Execution
                  </p>
                  <p className="text-sm sm:text-base font-display font-semibold mt-0.5">
                    From syllabus concepts to verified portfolio evidence and interview readiness
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Column Proof Strip */}
          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white border border-[#E7E3F0] rounded-2xl p-5">
              <p className="text-xs text-[#5E5873]">Integrated Modules</p>
              <p className="mt-1 font-display text-2xl font-bold text-[#28243A] tabular-nums">
                7 Workspaces
              </p>
              <p className="mt-1 text-xs text-[#5E5873]">Courses, skills, roadmap, portfolio, AI</p>
            </div>
            <div className="bg-white border border-[#E7E3F0] rounded-2xl p-5">
              <p className="text-xs text-[#5E5873]">Skill Competency Pillars</p>
              <p className="mt-1 font-display text-2xl font-bold text-[#28243A] tabular-nums">
                4 Domains
              </p>
              <p className="mt-1 text-xs text-[#5E5873]">Technical, Problem Solving, Comms, Pro</p>
            </div>
            <div className="bg-white border border-[#E7E3F0] rounded-2xl p-5">
              <p className="text-xs text-[#5E5873]">Career Tracks Modeled</p>
              <p className="mt-1 font-display text-2xl font-bold text-[#28243A] tabular-nums">
                4 Pathways
              </p>
              <p className="mt-1 text-xs text-[#5E5873]">AI/ML, Full-Stack AI, Data, MLOps</p>
            </div>
            <div className="bg-white border border-[#E7E3F0] rounded-2xl p-5">
              <p className="text-xs text-[#5E5873]">AI Mentoring Modes</p>
              <p className="mt-1 font-display text-2xl font-bold text-[#28243A] tabular-nums">
                7 Capabilities
              </p>
              <p className="mt-1 text-xs text-[#5E5873]">Powered by server-side Gemini API</p>
            </div>
          </div>
        </section>

        {/* Features Bento Grid */}
        <section id="features" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 border-t border-[#E7E3F0]">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#B42375]">Core Capabilities</p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#28243A]">
              One cohesive workspace replacing scattered spreadsheets, notes, and portals
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-6 gap-5">
            <div className="md:col-span-4 bg-white border border-[#E7E3F0] rounded-2xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs font-medium text-[#5E5873]">01 · AI Mentoring Studio</span>
                  <MessageSquareText className="w-5 h-5 text-[#B42375]" />
                </div>
                <h3 className="mt-3 font-display text-xl font-bold text-[#28243A]">
                  Context-Aware Gemini AI Student Assistant
                </h3>
                <p className="mt-2 text-sm text-[#5E5873] leading-relaxed">
                  Switch seamlessly across Concept Explanations, Career Guidance, Skill-Gap
                  Diagnostics, Tailored Project Ideas, Weekly Study Plans, and Mock Interview Prep
                  grounded in your actual profile and coursework.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#E7E3F0] flex items-center justify-between">
                <span className="text-xs text-[#5E5873]">
                  Server-side proxy · Transparent Demo fallback when key absent
                </span>
                <button
                  type="button"
                  onClick={() => onNavigateWorkspace('ai-assistant')}
                  className="text-sm font-semibold text-[#B42375] hover:underline underline-offset-4 cursor-pointer whitespace-nowrap"
                >
                  Open AI Assistant →
                </button>
              </div>
            </div>

            <div className="md:col-span-2 bg-[#EEE9FF]/55 border border-[#E7E3F0] rounded-2xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs font-medium text-[#5E5873]">02 · Diagnostics</span>
                  <BookOpen className="w-5 h-5 text-[#28243A]" />
                </div>
                <h3 className="mt-3 font-display text-lg font-bold text-[#28243A]">
                  Learning & Skill-Gap Analysis
                </h3>
                <p className="mt-2 text-sm text-[#5E5873] leading-relaxed">
                  Take interactive quizzes across Technical, Problem Solving, Communication, and
                  Professional domains to benchmark against your target role.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigateWorkspace('learning')}
                className="mt-6 text-left text-sm font-semibold text-[#28243A] hover:underline underline-offset-4 cursor-pointer"
              >
                Explore Skills Library →
              </button>
            </div>

            <div className="md:col-span-2 bg-[#FFF0F7]/75 border border-[#E7E3F0] rounded-2xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs font-medium text-[#5E5873]">03 · Career Strategy</span>
                  <Compass className="w-5 h-5 text-[#B42375]" />
                </div>
                <h3 className="mt-3 font-display text-lg font-bold text-[#28243A]">
                  Interactive Career Roadmaps
                </h3>
                <p className="mt-2 text-sm text-[#5E5873] leading-relaxed">
                  Track phase-by-phase milestones, interview prep checklists, and readiness scores
                  for AI/ML Engineer, Full-Stack AI, Data Science, or MLOps tracks.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigateWorkspace('roadmap')}
                className="mt-6 text-left text-sm font-semibold text-[#28243A] hover:underline underline-offset-4 cursor-pointer"
              >
                View Career Roadmap →
              </button>
            </div>

            <div className="md:col-span-2 bg-white border border-[#E7E3F0] rounded-2xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs font-medium text-[#5E5873]">04 · Proof of Work</span>
                  <FolderKanban className="w-5 h-5 text-[#28243A]" />
                </div>
                <h3 className="mt-3 font-display text-lg font-bold text-[#28243A]">
                  Project Portfolio & Evidence
                </h3>
                <p className="mt-2 text-sm text-[#5E5873] leading-relaxed">
                  Manage academic and personal builds with tech stacks, completion statuses, live
                  links, and verifiable evidence summaries for placements.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigateWorkspace('portfolio')}
                className="mt-6 text-left text-sm font-semibold text-[#28243A] hover:underline underline-offset-4 cursor-pointer"
              >
                Manage Portfolio →
              </button>
            </div>

            <div className="md:col-span-2 bg-white border border-[#E7E3F0] rounded-2xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs font-medium text-[#5E5873]">05 · Telemetry</span>
                  <BarChart3 className="w-5 h-5 text-[#B42375]" />
                </div>
                <h3 className="mt-3 font-display text-lg font-bold text-[#28243A]">
                  Progress & Readiness Analytics
                </h3>
                <p className="mt-2 text-sm text-[#5E5873] leading-relaxed">
                  Visualize weekly study consistency, monthly readiness curves, radar skill parity,
                  and prioritized improvement areas.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigateWorkspace('analytics')}
                className="mt-6 text-left text-sm font-semibold text-[#28243A] hover:underline underline-offset-4 cursor-pointer"
              >
                Inspect Analytics →
              </button>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 border-t border-[#E7E3F0]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-[#E7E3F0] bg-white">
                <img
                  src={ASSETS.bannerPathways}
                  alt="Geometric architectural steps representing structured student growth pathways"
                  referrerPolicy="no-referrer"
                  className="w-full h-64 sm:h-80 object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-7 space-y-6">
              <div>
                <p className="text-sm font-semibold text-[#B42375]">Workflow Architecture</p>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#28243A]">
                  How EduMate AI connects learning to placement outcomes
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  {
                    step: '01. Diagnose Baseline',
                    text: 'Complete quick domain assessments to measure Technical, Problem Solving, Communication, and Professional skill levels.',
                  },
                  {
                    step: '02. Target a Career Track',
                    text: 'Pick a goal such as AI / ML Engineer or Full-Stack AI Developer to unlock required benchmarks and milestones.',
                  },
                  {
                    step: '03. Ship Project Evidence',
                    text: 'Complete guided modules and log real projects with repositories, live demos, and demonstrated skills.',
                  },
                  {
                    step: '04. Iterate with Gemini AI',
                    text: 'Generate study schedules, resolve concept doubts, and rehearse role-specific interviews on demand.',
                  },
                ].map((item) => (
                  <div key={item.step} className="bg-white border border-[#E7E3F0] rounded-2xl p-5">
                    <h3 className="font-display text-base font-bold text-[#28243A]">{item.step}</h3>
                    <p className="mt-2 text-sm text-[#5E5873] leading-relaxed">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials / Cohort Feedback */}
        <section id="testimonials" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 border-t border-[#E7E3F0]">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#B42375]">MCA Cohort Perspectives</p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#28243A]">
              Built with university students for real semester workflows
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="bg-white border border-[#E7E3F0] rounded-2xl p-6 flex flex-col justify-between">
              <p className="text-sm text-[#28243A] leading-relaxed">
                “Before EduMate AI, my DSA practice, MCA coursework, and GitHub projects lived in
                three different places. Seeing my exact skill gap against AI/ML roles cut my study
                planning time in half.”
              </p>
              <div className="mt-6 pt-4 border-t border-[#E7E3F0]">
                <p className="text-sm font-semibold text-[#28243A]">Aastha Dhaiya</p>
                <p className="text-xs text-[#5E5873]">MCA (AI Fundamentals) · KIET University</p>
              </div>
            </div>

            <div className="bg-white border border-[#E7E3F0] rounded-2xl p-6 flex flex-col justify-between">
              <p className="text-sm text-[#28243A] leading-relaxed">
                “Having project evidence summaries right next to milestone checkboxes made our
                mid-semester faculty reviews clear and structured. Every team member knew which
                skills each deliverable proved.”
              </p>
              <div className="mt-6 pt-4 border-t border-[#E7E3F0]">
                <p className="text-sm font-semibold text-[#28243A]">Ankur Kumar & Arnav Singh</p>
                <p className="text-xs text-[#5E5873]">MCA Project Contributors · KIET University</p>
              </div>
            </div>

            <div className="bg-white border border-[#E7E3F0] rounded-2xl p-6 flex flex-col justify-between">
              <p className="text-sm text-[#28243A] leading-relaxed">
                “The Interview Prep and Skill-Gap modes inside the AI Assistant turn abstract
                career advice into concrete weekly sprints—especially when preparing for technical
                viva and campus drives.”
              </p>
              <div className="mt-6 pt-4 border-t border-[#E7E3F0]">
                <p className="text-sm font-semibold text-[#28243A]">Aakshat Kumar & Arjun Chandela</p>
                <p className="text-xs text-[#5E5873]">MCA Project Contributors · KIET University</p>
              </div>
            </div>
          </div>
        </section>

        {/* Academic Project Scope */}
        <section id="project-scope" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 border-t border-[#E7E3F0]">
          <div className="bg-white border border-[#E7E3F0] rounded-2xl p-6 sm:p-8">
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#B42375]">
                  <GraduationCap className="w-4 h-4" />
                  <span>MCA Academic Architecture · KIET Deemed to be University</span>
                </div>
                <h2 className="mt-2 font-display text-2xl font-bold text-[#28243A]">
                  Phased Implementation & Engineering Transparency
                </h2>
                <p className="mt-2 text-sm text-[#5E5873] leading-relaxed">
                  Guided by <strong className="text-[#28243A]">Mr. Aravind Reddy</strong> and{' '}
                  <strong className="text-[#28243A]">Dr. Neelam Rawat</strong>, EduMate AI follows
                  a clean modular progression separating frontend state, persistence, and server-side
                  AI inference.
                </p>
              </div>
              <button
                type="button"
                onClick={onGetStarted}
                className="px-5 py-2.5 rounded-xl bg-[#F98AC7] text-[#28243A] text-sm font-bold hover:bg-[#f474bb] transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start"
              >
                Launch Student Workspace
              </button>
            </div>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="rounded-xl bg-[#FAF9FC] border border-[#E7E3F0] p-4">
                <p className="text-xs font-mono text-[#B42375]">Phase 1 · Active</p>
                <h3 className="mt-1 font-display font-bold text-[#28243A]">Frontend MVP & Demo Auth</h3>
                <p className="mt-1.5 text-xs text-[#5E5873] leading-relaxed">
                  Complete multi-page React + TypeScript interface with localStorage persistence and
                  clearly labelled frontend demo authentication.
                </p>
              </div>
              <div className="rounded-xl bg-[#FAF9FC] border border-[#E7E3F0] p-4">
                <p className="text-xs font-mono text-[#5E5873]">Phase 2 · Modular Ready</p>
                <h3 className="mt-1 font-display font-bold text-[#28243A]">Database & Auth Backend</h3>
                <p className="mt-1.5 text-xs text-[#5E5873] leading-relaxed">
                  Isolated storage service layer ready to swap localStorage for PostgreSQL /
                  Firestore university SSO when institutional hosting is provisioned.
                </p>
              </div>
              <div className="rounded-xl bg-[#FAF9FC] border border-[#E7E3F0] p-4">
                <p className="text-xs font-mono text-[#B42375]">Phase 3 · Active</p>
                <h3 className="mt-1 font-display font-bold text-[#28243A]">Server-Side Gemini AI</h3>
                <p className="mt-1.5 text-xs text-[#5E5873] leading-relaxed">
                  Express proxy calling @google/genai on the server with automatic Demo Mode
                  transparency if API secrets are not configured.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#E7E3F0] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs sm:text-sm text-[#5E5873]">
          <div>
            <p className="font-display font-semibold text-[#28243A]">EduMate AI</p>
            <p className="mt-1">
              MCA (AI Fundamentals) Project · KIET Deemed to be University · Team: Aastha Dhaiya,
              Ankur Kumar, Aakshat Kumar, Arnav Singh, Arjun Chandela
            </p>
          </div>
          <div className="flex items-center gap-6 shrink-0">
            <button
              type="button"
              onClick={() => scrollToSection('features')}
              className="hover:text-[#28243A] cursor-pointer"
            >
              Features
            </button>
            <button
              type="button"
              onClick={() => onNavigateWorkspace('ai-assistant')}
              className="hover:text-[#28243A] cursor-pointer"
            >
              AI Assistant
            </button>
            <button
              type="button"
              onClick={onGetStarted}
              className="font-semibold text-[#28243A] hover:underline cursor-pointer"
            >
              Student Portal
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};
