import React, { useMemo, useState } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { ArrowRight } from 'lucide-react';
import { AppPage, AppState } from '../types';
import { computeReadinessMetrics } from '../services/storage';

interface AnalyticsPageProps {
  state: AppState;
  onNavigate: (page: AppPage) => void;
}

export const AnalyticsPage: React.FC<AnalyticsPageProps> = ({ state, onNavigate }) => {
  const [chartMetric, setChartMetric] = useState<'hours' | 'tasks'>('hours');
  const metrics = computeReadinessMetrics(state);
  const activeTrack = state.careerTracks[state.profile.careerGoalId];

  const totalWeeklyHours = useMemo(
    () => state.weeklyMetrics.reduce((acc, w) => acc + w.studyHours, 0).toFixed(1),
    [state.weeklyMetrics]
  );

  const monthlySeries = useMemo(() => {
    const base = [...state.monthlyMetrics];
    if (base.length > 0) {
      base[base.length - 1] = {
        ...base[base.length - 1],
        learningProgress: metrics.avgCourseProgress,
        readinessScore: metrics.careerReadinessScore,
        projectsShipped: metrics.completedProjects,
      };
    }
    return base;
  }, [state.monthlyMetrics, metrics]);

  const radarData = useMemo(
    () =>
      state.skills.slice(0, 6).map((s) => ({
        skill: s.name.split(' & ')[0],
        current: s.currentLevel,
        target: s.targetLevel,
      })),
    [state.skills]
  );

  const improvementAreas = useMemo(() => {
    return [...state.skills]
      .map((s) => ({
        ...s,
        gap: Math.max(0, s.targetLevel - s.currentLevel),
      }))
      .sort((a, b) => b.gap - a.gap)
      .slice(0, 4);
  }, [state.skills]);

  return (
    <div className="space-y-6">
      {/* KPI Overview */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-[#E7E3F0] rounded-2xl p-5">
          <p className="text-xs text-[#5E5873]">Weekly Study Time</p>
          <p className="mt-1.5 font-display text-3xl font-bold text-[#28243A] tabular-nums">
            {totalWeeklyHours} hrs
          </p>
          <p className="mt-1 text-xs text-[#5E5873]">Across 7 active study days</p>
        </div>

        <div className="bg-white border border-[#E7E3F0] rounded-2xl p-5">
          <p className="text-xs text-[#5E5873]">Course Completion</p>
          <p className="mt-1.5 font-display text-3xl font-bold text-[#28243A] tabular-nums">
            {metrics.avgCourseProgress}%
          </p>
          <p className="mt-1 text-xs text-[#5E5873] tabular-nums">
            {state.courses.filter((c) => c.progress === 100).length} of {state.courses.length} courses finished
          </p>
        </div>

        <div className="bg-white border border-[#E7E3F0] rounded-2xl p-5">
          <p className="text-xs text-[#5E5873]">Project Completion</p>
          <p className="mt-1.5 font-display text-3xl font-bold text-[#28243A] tabular-nums">
            {Math.round((metrics.completedProjects / Math.max(1, state.projects.length)) * 100)}%
          </p>
          <p className="mt-1 text-xs text-[#5E5873] tabular-nums">
            {metrics.completedProjects} completed · {state.projects.length - metrics.completedProjects} active/planned
          </p>
        </div>

        <div className="bg-[#FFF0F7]/75 border border-[#E7E3F0] rounded-2xl p-5">
          <p className="text-xs text-[#5E5873]">Career Readiness ({activeTrack.title})</p>
          <p className="mt-1.5 font-display text-3xl font-bold text-[#28243A] tabular-nums">
            {metrics.careerReadinessScore}%
          </p>
          <p className="mt-1 text-xs text-[#B42375] font-medium">
            Weighted across skills, courses & projects
          </p>
        </div>
      </section>

      {/* Row 1 Charts: Trajectory & Weekly Activity */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white border border-[#E7E3F0] rounded-2xl p-6">
          <div className="mb-4">
            <h2 className="font-display text-base font-bold text-[#28243A]">
              Learning Progress & Career Readiness Trajectory
            </h2>
            <p className="text-xs text-[#5E5873]">
              5-month progression combining syllabus mastery and placement milestones
            </p>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlySeries} margin={{ top: 10, right: 16, left: -16, bottom: 0 }}>
                <defs>
                  <linearGradient id="readinessGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#F98AC7" stopOpacity={0.5} />
                    <stop offset="95%" stopColor="#F98AC7" stopOpacity={0.02} />
                  </linearGradient>
                  <linearGradient id="learningGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#28243A" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#28243A" stopOpacity={0.01} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E7E3F0" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#5E5873' }} axisLine={false} tickLine={false} />
                <YAxis domain={[0, 100]} unit="%" tick={{ fontSize: 12, fill: '#5E5873' }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#FFFFFF',
                    borderColor: '#E7E3F0',
                    borderRadius: '12px',
                    fontSize: '12px',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Area
                  type="monotone"
                  dataKey="readinessScore"
                  name="Career Readiness %"
                  stroke="#B42375"
                  strokeWidth={2.5}
                  fill="url(#readinessGrad)"
                />
                <Area
                  type="monotone"
                  dataKey="learningProgress"
                  name="Course Mastery %"
                  stroke="#28243A"
                  strokeWidth={2}
                  fill="url(#learningGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-5 bg-white border border-[#E7E3F0] rounded-2xl p-6">
          <div className="flex items-center justify-between gap-2 mb-4">
            <div>
              <h2 className="font-display text-base font-bold text-[#28243A]">
                Weekly Activity Breakdown
              </h2>
              <p className="text-xs text-[#5E5873]">Daily study effort vs. completed tasks</p>
            </div>
            <div className="flex items-center gap-1 p-1 rounded-lg bg-[#FAF9FC] border border-[#E7E3F0]">
              <button
                type="button"
                onClick={() => setChartMetric('hours')}
                className={`px-2.5 py-1 rounded-md text-xs font-semibold cursor-pointer ${
                  chartMetric === 'hours' ? 'bg-white text-[#28243A] shadow-xs' : 'text-[#5E5873]'
                }`}
              >
                Hours
              </button>
              <button
                type="button"
                onClick={() => setChartMetric('tasks')}
                className={`px-2.5 py-1 rounded-md text-xs font-semibold cursor-pointer ${
                  chartMetric === 'tasks' ? 'bg-white text-[#28243A] shadow-xs' : 'text-[#5E5873]'
                }`}
              >
                Tasks
              </button>
            </div>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={state.weeklyMetrics} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E7E3F0" vertical={false} />
                <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#5E5873' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: '#5E5873' }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#FFFFFF',
                    borderColor: '#E7E3F0',
                    borderRadius: '12px',
                    fontSize: '12px',
                  }}
                />
                <Bar
                  dataKey={chartMetric === 'hours' ? 'studyHours' : 'tasksCompleted'}
                  name={chartMetric === 'hours' ? 'Study Hours' : 'Tasks Completed'}
                  fill={chartMetric === 'hours' ? '#F98AC7' : '#28243A'}
                  radius={[8, 8, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* Row 2: Skill Radar & Suggested Improvement Areas */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 bg-white border border-[#E7E3F0] rounded-2xl p-6">
          <div className="mb-2">
            <h2 className="font-display text-base font-bold text-[#28243A]">
              Skill Parity vs. Role Target
            </h2>
            <p className="text-xs text-[#5E5873]">
              Comparing current mastery against {activeTrack.title} benchmarks
            </p>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData} cx="50%" cy="50%" outerRadius="72%">
                <PolarGrid stroke="#E7E3F0" />
                <PolarAngleAxis dataKey="skill" tick={{ fontSize: 11, fill: '#28243A' }} />
                <Radar
                  name="Target Benchmark"
                  dataKey="target"
                  stroke="#28243A"
                  fill="#EEE9FF"
                  fillOpacity={0.55}
                />
                <Radar
                  name="Current Level"
                  dataKey="current"
                  stroke="#B42375"
                  fill="#F98AC7"
                  fillOpacity={0.45}
                />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#FFFFFF',
                    borderColor: '#E7E3F0',
                    borderRadius: '12px',
                    fontSize: '12px',
                  }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-6 bg-white border border-[#E7E3F0] rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <h2 className="font-display text-base font-bold text-[#28243A]">
              Suggested Improvement Areas
            </h2>
            <p className="mt-1 text-xs text-[#5E5873]">
              Prioritized dynamically from your widest competency gaps
            </p>

            <div className="mt-4 space-y-3">
              {improvementAreas.map((area) => (
                <div
                  key={area.id}
                  className="p-4 rounded-xl bg-[#FAF9FC] border border-[#E7E3F0] flex items-center justify-between gap-4"
                >
                  <div className="min-w-0">
                    <p className="text-xs text-[#5E5873]">{area.category}</p>
                    <p className="font-display text-sm font-bold text-[#28243A] truncate">
                      {area.name}
                    </p>
                    <p className="mt-0.5 text-xs text-[#5E5873] tabular-nums">
                      Current {area.currentLevel}% · Target {area.targetLevel}%
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="font-mono text-sm font-bold text-[#B42375] tabular-nums">
                      {area.gap > 0 ? `-${area.gap}%` : 'On Target'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-[#E7E3F0] flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => onNavigate('learning')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#28243A] hover:text-[#B42375] cursor-pointer"
            >
              <span>Run Skill Assessment</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('ai-assistant')}
              className="px-4 py-2 rounded-xl bg-[#28243A] text-white text-xs font-semibold hover:bg-[#383250] cursor-pointer"
            >
              Ask AI for Improvement Plan
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
