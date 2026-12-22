/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AppHeader } from './components/AppHeader';
import { Sidebar } from './components/Sidebar';
import { ToastContainer } from './components/Toast';
import { ASSETS } from './data/seedData';
import { useToast } from './hooks/useToast';
import { AIAssistantPage } from './pages/AIAssistantPage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { AuthPage } from './pages/AuthPage';
import { CareerRoadmapPage } from './pages/CareerRoadmapPage';
import { DashboardPage } from './pages/DashboardPage';
import { LandingPage } from './pages/LandingPage';
import { LearningSkillsPage } from './pages/LearningSkillsPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { ProfilePage } from './pages/ProfilePage';
import {
  computeReadinessMetrics,
  loadAppState,
  resetAppState,
  saveAppState,
} from './services/storage';
import {
  AppPage,
  AppState,
  CareerGoalId,
  ChatMessage,
  ProjectItem,
  SkillCategory,
  StudentProfile,
} from './types';

export default function App() {
  const [state, setState] = useState<AppState>(() => loadAppState());
  const [currentPage, setCurrentPage] = useState<AppPage>(() =>
    loadAppState().isAuthenticated ? 'dashboard' : 'landing'
  );
  const [pendingPage, setPendingPage] = useState<AppPage | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [prefilledAIPrompt, setPrefilledAIPrompt] = useState<string | null>(null);
  const { toasts, showToast, dismissToast } = useToast();

  useEffect(() => {
    saveAppState(state);
  }, [state]);

  const metrics = computeReadinessMetrics(state);

  const handleNavigate = (page: AppPage) => {
    if (page === 'landing' || page === 'auth') {
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (!state.isAuthenticated) {
      setPendingPage(page);
      setCurrentPage('auth');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLoginSuccess = (opts?: { name?: string; email?: string }) => {
    setState((prev) => ({
      ...prev,
      isAuthenticated: true,
      profile: {
        ...prev.profile,
        ...(opts?.name ? { name: opts.name } : {}),
        ...(opts?.email ? { email: opts.email } : {}),
      },
    }));
    const destination = pendingPage || 'dashboard';
    setPendingPage(null);
    setCurrentPage(destination);
  };

  const handleLogout = () => {
    setState((prev) => ({ ...prev, isAuthenticated: false }));
    setCurrentPage('landing');
    showToast('Signed out of EduMate AI workspace', 'info');
  };

  const handleToggleTask = (taskId: string) => {
    setState((prev) => ({
      ...prev,
      tasks: prev.tasks.map((t) =>
        t.id === taskId ? { ...t, completed: !t.completed } : t
      ),
    }));
  };

  const handleAddTask = (title: string, category: SkillCategory) => {
    setState((prev) => ({
      ...prev,
      tasks: [
        {
          id: `tsk-${Date.now()}`,
          title,
          dueDate: 'This week',
          category,
          completed: false,
          priority: 'Medium',
        },
        ...prev.tasks,
      ],
    }));
    showToast('Task added to your study schedule');
  };

  const handleToggleCourseModule = (courseId: string, moduleId: string) => {
    setState((prev) => {
      let updatedCourseTitle = '';
      let updatedProgress = 0;

      const courses = prev.courses.map((course) => {
        if (course.id !== courseId) return course;
        const modules = course.modules.map((m) =>
          m.id === moduleId ? { ...m, completed: !m.completed } : m
        );
        const completed = modules.filter((m) => m.completed).length;
        const progress = Math.round((completed / Math.max(1, modules.length)) * 100);
        updatedCourseTitle = course.title;
        updatedProgress = progress;
        return { ...course, modules, progress };
      });

      return {
        ...prev,
        courses,
        activities: [
          {
            id: `act-${Date.now()}`,
            title: 'Updated Course Progress',
            detail: `${updatedCourseTitle} · ${updatedProgress}% complete`,
            timestamp: 'Just now',
            type: 'course',
          },
          ...prev.activities.slice(0, 7),
        ],
      };
    });
    showToast('Course progress updated');
  };

  const handleCompleteAssessment = (category: SkillCategory | 'All', scorePct: number) => {
    setState((prev) => {
      const skills = prev.skills.map((skill) => {
        if (category !== 'All' && skill.category !== category) return skill;
        const blended = Math.min(
          98,
          Math.max(skill.currentLevel, Math.round(skill.currentLevel * 0.65 + scorePct * 0.35))
        );
        return { ...skill, currentLevel: blended, lastAssessed: 'Just now' };
      });

      return {
        ...prev,
        skills,
        activities: [
          {
            id: `act-${Date.now()}`,
            title: 'Skill Assessment Completed',
            detail: `${category} benchmark scored ${scorePct}%`,
            timestamp: 'Just now',
            type: 'skill',
          },
          ...prev.activities.slice(0, 7),
        ],
      };
    });
    showToast(`Assessment recorded (${scorePct}%) — Skill-gap matrix updated`);
  };

  const handleSelectGoal = (goalId: CareerGoalId) => {
    setState((prev) => ({
      ...prev,
      profile: { ...prev.profile, careerGoalId: goalId },
    }));
    showToast(`Career roadmap switched to ${state.careerTracks[goalId].title}`);
  };

  const handleToggleMilestone = (goalId: CareerGoalId, milestoneId: string) => {
    setState((prev) => {
      const track = prev.careerTracks[goalId];
      let toggledTitle = '';
      const milestones = track.milestones.map((m) => {
        if (m.id !== milestoneId) return m;
        toggledTitle = m.title;
        return { ...m, completed: !m.completed };
      });
      return {
        ...prev,
        careerTracks: {
          ...prev.careerTracks,
          [goalId]: { ...track, milestones },
        },
        activities: [
          {
            id: `act-${Date.now()}`,
            title: 'Career Milestone Updated',
            detail: toggledTitle,
            timestamp: 'Just now',
            type: 'milestone',
          },
          ...prev.activities.slice(0, 7),
        ],
      };
    });
  };

  const handleToggleInterviewTopic = (goalId: CareerGoalId, topicId: string) => {
    setState((prev) => {
      const track = prev.careerTracks[goalId];
      const interviewTopics = track.interviewTopics.map((t) =>
        t.id === topicId ? { ...t, practiced: !t.practiced } : t
      );
      return {
        ...prev,
        careerTracks: {
          ...prev.careerTracks,
          [goalId]: { ...track, interviewTopics },
        },
      };
    });
  };

  const handleAdoptSuggestedProject = (suggested: {
    title: string;
    description: string;
    techStack: string[];
    skills: string[];
  }) => {
    setState((prev) => ({
      ...prev,
      projects: [
        {
          id: `prj-${Date.now()}`,
          title: suggested.title,
          description: suggested.description,
          techStack: suggested.techStack,
          skillsDemonstrated: suggested.skills,
          status: 'Planned',
          evidenceSummary: 'Added from Career Roadmap suggested projects.',
          liveUrl: '',
          repoUrl: '',
          thumbnailUrl: ASSETS.projectPortfolio,
          updatedAt: 'Just now',
        },
        ...prev.projects,
      ],
    }));
    showToast(`Added "${suggested.title}" to your Portfolio`);
  };

  const handlePracticeInterviewWithAI = (prompt: string) => {
    setPrefilledAIPrompt(prompt);
    setCurrentPage('ai-assistant');
  };

  const handleAddProject = (project: Omit<ProjectItem, 'id' | 'updatedAt'>) => {
    setState((prev) => ({
      ...prev,
      projects: [
        { ...project, id: `prj-${Date.now()}`, updatedAt: 'Just now' },
        ...prev.projects,
      ],
      activities: [
        {
          id: `act-${Date.now()}`,
          title: 'New Portfolio Project Added',
          detail: project.title,
          timestamp: 'Just now',
          type: 'project',
        },
        ...prev.activities.slice(0, 7),
      ],
    }));
    showToast('Project added to portfolio');
  };

  const handleUpdateProject = (id: string, project: Omit<ProjectItem, 'id' | 'updatedAt'>) => {
    setState((prev) => ({
      ...prev,
      projects: prev.projects.map((p) =>
        p.id === id ? { ...p, ...project, updatedAt: 'Just now' } : p
      ),
    }));
    showToast('Project updated');
  };

  const handleDeleteProject = (id: string) => {
    setState((prev) => ({
      ...prev,
      projects: prev.projects.filter((p) => p.id !== id),
    }));
    showToast('Project removed from portfolio', 'info');
  };

  const handleAppendMessages = (messages: ChatMessage[]) => {
    setState((prev) => ({
      ...prev,
      chatHistory: [...prev.chatHistory, ...messages],
    }));
  };

  const handleClearChat = () => {
    setState((prev) => ({ ...prev, chatHistory: [] }));
  };

  const handleSaveProfile = (updated: StudentProfile) => {
    setState((prev) => ({ ...prev, profile: updated }));
    showToast('Student profile saved');
  };

  const handleAddSkill = (name: string, category: SkillCategory, level: number) => {
    setState((prev) => ({
      ...prev,
      skills: [
        ...prev.skills,
        {
          id: `sk-${Date.now()}`,
          name,
          category,
          currentLevel: level,
          targetLevel: 85,
          lastAssessed: 'Just now',
        },
      ],
    }));
    showToast(`Added "${name}" to tracked skills`);
  };

  const handleResetDemoData = () => {
    const fresh = resetAppState();
    setState({ ...fresh, isAuthenticated: true });
    showToast('Demo data restored to defaults', 'info');
  };

  if (currentPage === 'landing') {
    return (
      <>
        <LandingPage
          isAuthenticated={state.isAuthenticated}
          onGetStarted={() => handleNavigate(state.isAuthenticated ? 'dashboard' : 'auth')}
          onNavigateWorkspace={(page) => handleNavigate(page)}
        />
        <ToastContainer toasts={toasts} onDismiss={dismissToast} />
      </>
    );
  }

  if (currentPage === 'auth') {
    return (
      <>
        <AuthPage
          onBackToLanding={() => setCurrentPage('landing')}
          onLoginSuccess={handleLoginSuccess}
          onNotify={showToast}
        />
        <ToastContainer toasts={toasts} onDismiss={dismissToast} />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF9FC] text-[#28243A] flex">
      <Sidebar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onLogout={handleLogout}
        profile={state.profile}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
        readinessScore={metrics.careerReadinessScore}
      />

      <div className="flex-1 min-w-0 flex flex-col">
        <AppHeader
          currentPage={currentPage}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onNavigate={handleNavigate}
          studentName={state.profile.name}
        />

        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          {currentPage === 'dashboard' && (
            <DashboardPage
              state={state}
              onNavigate={handleNavigate}
              onToggleTask={handleToggleTask}
              onAddTask={handleAddTask}
            />
          )}

          {currentPage === 'learning' && (
            <LearningSkillsPage
              state={state}
              onToggleCourseModule={handleToggleCourseModule}
              onCompleteAssessment={handleCompleteAssessment}
              onNavigate={handleNavigate}
            />
          )}

          {currentPage === 'roadmap' && (
            <CareerRoadmapPage
              state={state}
              onSelectGoal={handleSelectGoal}
              onToggleMilestone={handleToggleMilestone}
              onToggleInterviewTopic={handleToggleInterviewTopic}
              onAdoptSuggestedProject={handleAdoptSuggestedProject}
              onPracticeInterviewWithAI={handlePracticeInterviewWithAI}
              onNavigate={handleNavigate}
            />
          )}

          {currentPage === 'portfolio' && (
            <PortfolioPage
              state={state}
              onAddProject={handleAddProject}
              onUpdateProject={handleUpdateProject}
              onDeleteProject={handleDeleteProject}
            />
          )}

          {currentPage === 'analytics' && (
            <AnalyticsPage state={state} onNavigate={handleNavigate} />
          )}

          {currentPage === 'ai-assistant' && (
            <AIAssistantPage
              state={state}
              prefilledPrompt={prefilledAIPrompt}
              onConsumePrefilledPrompt={() => setPrefilledAIPrompt(null)}
              onAppendMessages={handleAppendMessages}
              onClearChat={handleClearChat}
              onNotify={showToast}
            />
          )}

          {currentPage === 'profile' && (
            <ProfilePage
              state={state}
              onSaveProfile={handleSaveProfile}
              onAddSkill={handleAddSkill}
              onResetDemoData={handleResetDemoData}
            />
          )}
        </main>
      </div>

      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
