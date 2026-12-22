import React, { useState } from 'react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  ArrowRight,
  BookOpen,
  CheckSquare,
  Compass,
  FolderKanban,
  MessageSquareText,
  Plus,
  Square,
  Target,
} from 'lucide-react';
import { AppPage, AppState, SkillCategory } from '../types';
import { computeReadinessMetrics } from '../services/storage';

interface DashboardPageProps {
  state: AppState;
  onNavigate: (page: AppPage) => void;
  onToggleTask: (taskId: string) => void;
  onAddTask: (title: string, category: SkillCategory) => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({
  state,
  onNavigate,
  onToggleTask,
  onAddTask,
}) => {
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskCategory, setNewTaskCategory] = useState<SkillCategory>('Technical Skills');
  const metrics = computeReadinessMetrics(state);
  const activeTrack = state.careerTracks[state.profile.careerGoalId];

  const skillsInProgress = state.skills.filter((s) => s.currentLevel < s.targetLevel).length;
  const recommendedCourses = state.courses.filter((c) => c.progress < 100).slice(0, 3);
  const topGapSkill = [...state.skills].sort(
    (a, b) => b.targetLevel - b.currentLevel - (a.targetLevel - a.currentLevel)
  )[0];

  const handleTaskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    onAddTask(newTaskTitle.trim(), newTaskCategory);
    setNewTaskTitle('');
  };

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <section className="bg-white border border-[#E7E3F0] rounded-2xl p-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
        <div className="flex items-start sm:items-center gap-4">
          <img
            src={state.profile.avatarUrl}
            alt={state.profile.name}
            referrerPolicy="no-referrer"
            className="w-14 h-14 rounded-2xl object-cover border border-[#E7E3F0] shrink-0 bg-[#EEE9FF]"
          />
          <div>
            <p className="text-xs font-medium text-[#B42375]">
              {state.profile.university} · {state.profile.programme}
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#28243A]">
              Welcome back, {state.profile.name.split(' ')[0]}
            </h2>
            <p className="mt-1 text-sm text-[#5E5873]">
              Active Career Goal: <span className="font-semibold text-[#28243A]">{activeTrack.title}</span> ·{' '}
              <span className="tabular-nums">{metrics.completedMilestones}/{metrics.totalMilestones}</span> milestones completed
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('learning')}
            className="px-4 py-2.5 rounded-xl bg-[#FAF9FC] border border-[#E7E3F0] text-sm font-semibold text-[#28243A] hover:bg-[#EEE9FF]/60 transition-colors whitespace-nowrap cursor-pointer"
          >
            Take Skill Check
          </button>
          <button
            type="button"
            onClick={() => onNavigate('ai-assistant')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#F98AC7] text-[#28243A] text-sm font-bold hover:bg-[#f474bb] transition-colors whitespace-nowrap cursor-pointer"
          >
            <MessageSquareText className="w-4 h-4" />
            <span>AI Study Mentor</span>
          </button>
        </div>
      </section>

      {/* 4 KPI Summary Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-white border border-[#E7E3F0] rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs text-[#5E5873]">
            <span>Total Learning Progress</span>
            <BookOpen className="w-4 h-4 text-[#B42375]" />
          </div>
          <p className="mt-2 font-display text-3xl font-bold text-[#28243A] tabular-nums">
            {metrics.avgCourseProgress}%
          </p>
          <p className="mt-1 text-xs text-[#5E5873] tabular-nums">
            Across {state.courses.length} active courses
          </p>
        </div>

        <div className="bg-white border border-[#E7E3F0] rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs text-[#5E5873]">
            <span>Skills in Progress</span>
            <Target className="w-4 h-4 text-[#28243A]" />
          </div>
          <p className="mt-2 font-display text-3xl font-bold text-[#28243A] tabular-nums">
            {skillsInProgress}
          </p>
          <p className="mt-1 text-xs text-[#5E5873] tabular-nums">
            {state.skills.length - skillsInProgress} skills at target benchmark
          </p>
        </div>

        <div className="bg-white border border-[#E7E3F0] rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs text-[#5E5873]">
            <span>Projects Completed</span>
            <FolderKanban className="w-4 h-4 text-[#B42375]" />
          </div>
          <p className="mt-2 font-display text-3xl font-bold text-[#28243A] tabular-nums">
            {metrics.completedProjects}
            <span className="text-base font-normal text-[#5E5873]"> / {state.projects.length}</span>
          </p>
          <p className="mt-1 text-xs text-[#5E5873]">Portfolio evidence verified</p>
        </div>

        <div className="bg-[#EEE9FF]/55 border border-[#E7E3F0] rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs text-[#5E5873]">
            <span>Career Readiness Score</span>
            <Compass className="w-4 h-4 text-[#28243A]" />
          </div>
          <p className="mt-2 font-display text-3xl font-bold text-[#28243A] tabular-nums">
            {metrics.careerReadinessScore}%
          </p>
          <p className="mt-1 text-xs text-[#B42375] font-medium">
            Target: 85% before placements
          </p>
        </div>
      </section>

      {/* Main Grid: Chart + Tasks */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white border border-[#E7E3F0] rounded-2xl p-6">
          <div className="flex items-center justify-between gap-4 mb-4">
            <div>
              <h3 className="font-display text-base font-bold text-[#28243A]">
                Weekly Learning Hours
              </h3>
              <p className="text-xs text-[#5E5873]">
                Consistent study cadence across the current week
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('analytics')}
              className="text-xs font-semibold text-[#B42375] hover:underline cursor-pointer whitespace-nowrap"
            >
              Full Analytics →
            </button>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={state.weeklyMetrics} margin={{ top: 10, right: 12, left: -18, bottom: 0 }}>
                <defs>
                  <linearGradient id="edumatePink" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#F98AC7" stopOpacity={0.55} />
                    <stop offset="95%" stopColor="#EEE9FF" stopOpacity={0.05} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E7E3F0" vertical={false} />
                <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#5E5873' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: '#5E5873' }} axisLine={false} tickLine={false} unit="h" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#FFFFFF',
                    borderColor: '#E7E3F0',
                    borderRadius: '12px',
                    fontSize: '12px',
                    color: '#28243A',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="studyHours"
                  name="Study Hours"
                  stroke="#B42375"
                  strokeWidth={2.5}
                  fill="url(#edumatePink)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-5 bg-white border border-[#E7E3F0] rounded-2xl p-6 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-display text-base font-bold text-[#28243A]">Upcoming Tasks</h3>
              <p className="text-xs text-[#5E5873] tabular-nums">
                {state.tasks.filter((t) => !t.completed).length} remaining this week
              </p>
            </div>
          </div>

          <form onSubmit={handleTaskSubmit} className="flex gap-2 mb-4">
            <input
              type="text"
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
              placeholder="Add study or sprint task..."
              aria-label="New task title"
              className="flex-1 min-w-0 px-3 py-2 rounded-xl border border-[#E7E3F0] bg-[#FAF9FC] text-sm text-[#28243A] focus:outline-none focus:border-[#28243A] focus:bg-white"
            />
            <select
              value={newTaskCategory}
              onChange={(e) => setNewTaskCategory(e.target.value as SkillCategory)}
              aria-label="Task category"
              className="hidden sm:block px-2.5 py-2 rounded-xl border border-[#E7E3F0] bg-[#FAF9FC] text-xs text-[#28243A]"
            >
              <option value="Technical Skills">Tech</option>
              <option value="Problem Solving">DSA</option>
              <option value="Communication">Comms</option>
              <option value="Professional Skills">Pro</option>
            </select>
            <button
              type="submit"
              aria-label="Add task"
              className="px-3 py-2 rounded-xl bg-[#28243A] text-white hover:bg-[#383250] transition-colors cursor-pointer shrink-0"
            >
              <Plus className="w-4 h-4" />
            </button>
          </form>

          <div className="space-y-2.5 flex-1 overflow-y-auto max-h-60 pr-1">
            {state.tasks.map((task) => (
              <button
                key={task.id}
                type="button"
                onClick={() => onToggleTask(task.id)}
                className="w-full text-left flex items-start gap-3 p-3 rounded-xl border border-[#E7E3F0] hover:bg-[#FAF9FC] transition-colors cursor-pointer"
              >
                {task.completed ? (
                  <CheckSquare className="w-4 h-4 text-[#B42375] shrink-0 mt-0.5" />
                ) : (
                  <Square className="w-4 h-4 text-[#5E5873] shrink-0 mt-0.5" />
                )}
                <div className="min-w-0 flex-1">
                  <p
                    className={`text-sm font-medium leading-snug ${
                      task.completed ? 'line-through text-[#5E5873]' : 'text-[#28243A]'
                    }`}
                  >
                    {task.title}
                  </p>
                  <p className="mt-1 text-xs text-[#5E5873]">
                    {task.category} · {task.dueDate} · {task.priority} priority
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Grid: Recommended Courses, AI Recommendations, Recent Activity */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 bg-white border border-[#E7E3F0] rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display text-base font-bold text-[#28243A]">Recommended Courses</h3>
            <button
              type="button"
              onClick={() => onNavigate('learning')}
              className="text-xs font-semibold text-[#B42375] hover:underline cursor-pointer"
            >
              View All →
            </button>
          </div>
          <div className="space-y-3">
            {recommendedCourses.map((course) => (
              <div
                key={course.id}
                className="p-4 rounded-xl bg-[#FAF9FC] border border-[#E7E3F0]"
              >
                <div className="flex items-center justify-between gap-2 text-xs text-[#5E5873]">
                  <span>{course.category} · {course.level}</span>
                  <span className="font-mono font-semibold text-[#28243A] tabular-nums">
                    {course.progress}%
                  </span>
                </div>
                <p className="mt-1 font-display text-sm font-bold text-[#28243A]">{course.title}</p>
                <div className="mt-2.5 h-1.5 w-full rounded-full bg-white overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#F98AC7]"
                    style={{ width: `${course.progress}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-4 bg-[#FFF0F7]/70 border border-[#E7E3F0] rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <p className="text-xs font-semibold text-[#B42375]">AI-Powered Recommendations</p>
            <h3 className="mt-1.5 font-display text-lg font-bold text-[#28243A]">
              Focus Next: {topGapSkill?.name || 'Data Structures & Algorithms'}
            </h3>
            <p className="mt-2 text-sm text-[#5E5873] leading-relaxed">
              Closing your{' '}
              <span className="font-mono font-semibold text-[#28243A] tabular-nums">
                {topGapSkill ? topGapSkill.targetLevel - topGapSkill.currentLevel : 17}%
              </span>{' '}
              gap in {topGapSkill?.name} and completing Phase 3 of your {activeTrack.title} roadmap
              gives the fastest boost to placement readiness.
            </p>
          </div>

          <div className="mt-5 space-y-2.5">
            <button
              type="button"
              onClick={() => onNavigate('ai-assistant')}
              className="w-full flex items-center justify-between px-4 py-2.5 rounded-xl bg-[#28243A] text-white text-xs sm:text-sm font-semibold hover:bg-[#383250] transition-colors cursor-pointer"
            >
              <span>Ask AI for a 7-Day Study Sprint</span>
              <ArrowRight className="w-4 h-4 text-[#F98AC7]" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('roadmap')}
              className="w-full flex items-center justify-between px-4 py-2.5 rounded-xl bg-white border border-[#E7E3F0] text-[#28243A] text-xs sm:text-sm font-semibold hover:bg-[#FAF9FC] transition-colors cursor-pointer"
            >
              <span>Review Career Milestones</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="lg:col-span-3 bg-white border border-[#E7E3F0] rounded-2xl p-6">
          <h3 className="font-display text-base font-bold text-[#28243A] mb-4">Recent Activity</h3>
          <div className="space-y-4">
            {state.activities.slice(0, 4).map((act) => (
              <div key={act.id} className="pb-3 border-b border-[#E7E3F0] last:border-b-0 last:pb-0">
                <p className="text-sm font-semibold text-[#28243A] leading-snug">{act.title}</p>
                <p className="mt-0.5 text-xs text-[#5E5873]">{act.detail}</p>
                <p className="mt-1 text-[11px] text-[#5E5873]">{act.timestamp}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
