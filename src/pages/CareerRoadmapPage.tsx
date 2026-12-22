import React from 'react';
import {
  CheckCircle2,
  Circle,
  Compass,
  FolderPlus,
  MessageSquareText,
} from 'lucide-react';
import { AppPage, AppState, CareerGoalId } from '../types';
import { computeReadinessMetrics } from '../services/storage';

interface CareerRoadmapPageProps {
  state: AppState;
  onSelectGoal: (goalId: CareerGoalId) => void;
  onToggleMilestone: (goalId: CareerGoalId, milestoneId: string) => void;
  onToggleInterviewTopic: (goalId: CareerGoalId, topicId: string) => void;
  onAdoptSuggestedProject: (project: {
    title: string;
    description: string;
    techStack: string[];
    skills: string[];
  }) => void;
  onPracticeInterviewWithAI: (question: string) => void;
  onNavigate: (page: AppPage) => void;
}

export const CareerRoadmapPage: React.FC<CareerRoadmapPageProps> = ({
  state,
  onSelectGoal,
  onToggleMilestone,
  onToggleInterviewTopic,
  onAdoptSuggestedProject,
  onPracticeInterviewWithAI,
}) => {
  const tracks = Object.values(state.careerTracks);
  const activeTrack = state.careerTracks[state.profile.careerGoalId];
  const metrics = computeReadinessMetrics(state);

  return (
    <div className="space-y-6">
      {/* Career Goal Selector */}
      <section className="bg-white border border-[#E7E3F0] rounded-2xl p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-[#B42375]">Target Career Trajectory</p>
            <h2 className="mt-1 font-display text-xl font-bold text-[#28243A]">
              Personalized Career Roadmap
            </h2>
            <p className="mt-1 text-sm text-[#5E5873]">
              Select your target career goal to calibrate milestones, required skills, portfolio
              projects, and interview prep.
            </p>
          </div>
          <div className="rounded-xl bg-[#EEE9FF]/70 px-4 py-3 shrink-0">
            <p className="text-xs text-[#5E5873]">Career Readiness Score</p>
            <p className="font-display text-2xl font-bold text-[#28243A] tabular-nums">
              {metrics.careerReadinessScore}%
            </p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {tracks.map((track) => {
            const active = track.id === activeTrack.id;
            return (
              <button
                key={track.id}
                type="button"
                onClick={() => onSelectGoal(track.id)}
                className={`text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#FFF0F7] border-[#F98AC7] text-[#28243A]'
                    : 'bg-[#FAF9FC] border-[#E7E3F0] text-[#5E5873] hover:bg-white hover:text-[#28243A]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-sm font-bold text-[#28243A]">
                    {track.title}
                  </span>
                  <Compass
                    className={`w-4 h-4 shrink-0 ${active ? 'text-[#B42375]' : 'text-[#5E5873]'}`}
                  />
                </div>
                <p className="mt-1.5 text-xs text-[#5E5873] line-clamp-2">{track.summary}</p>
              </button>
            );
          })}
        </div>

        <div className="mt-5 pt-4 border-t border-[#E7E3F0] flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#5E5873]">
          <span>
            <strong className="text-[#28243A]">Roles:</strong> {activeTrack.keyRoles.join(' · ')}
          </span>
          <span aria-hidden="true">/</span>
          <span>
            <strong className="text-[#28243A]">Graduate Benchmark:</strong>{' '}
            {activeTrack.targetSalaryBand}
          </span>
        </div>
      </section>

      {/* Main Split: Interactive Milestones + Required Skills & Suggested Projects */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-7 bg-white border border-[#E7E3F0] rounded-2xl p-6">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="font-display text-base font-bold text-[#28243A]">
                Career Milestones ({metrics.completedMilestones}/{metrics.totalMilestones})
              </h3>
              <p className="text-xs text-[#5E5873]">
                Click any milestone to toggle completion status
              </p>
            </div>
            <span className="font-mono text-sm font-bold text-[#B42375] tabular-nums">
              {metrics.milestoneRatio}%
            </span>
          </div>

          <div className="space-y-3">
            {activeTrack.milestones.map((milestone) => (
              <button
                key={milestone.id}
                type="button"
                onClick={() => onToggleMilestone(activeTrack.id, milestone.id)}
                className={`w-full text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                  milestone.completed
                    ? 'bg-[#FAF9FC] border-[#E7E3F0]'
                    : 'bg-white border-[#E7E3F0] hover:bg-[#FFF0F7]/50'
                }`}
              >
                <div className="flex items-start gap-3">
                  {milestone.completed ? (
                    <CheckCircle2 className="w-5 h-5 text-[#B42375] shrink-0 mt-0.5" />
                  ) : (
                    <Circle className="w-5 h-5 text-[#5E5873] shrink-0 mt-0.5" />
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#5E5873]">
                      <span className="font-medium text-[#B42375]">{milestone.phase}</span>
                      <span>{milestone.timeline}</span>
                    </div>
                    <h4
                      className={`mt-1 font-display text-sm sm:text-base font-bold ${
                        milestone.completed ? 'text-[#5E5873] line-through' : 'text-[#28243A]'
                      }`}
                    >
                      {milestone.title}
                    </h4>
                    <p className="mt-1.5 text-xs text-[#5E5873]">
                      <strong className="text-[#28243A]">Deliverable:</strong> {milestone.deliverable}
                    </p>
                    <p className="mt-1 text-xs text-[#5E5873]">
                      Skills: {milestone.requiredSkills.join(' · ')}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>

        <section className="lg:col-span-5 space-y-6">
          {/* Required Skills Benchmark */}
          <div className="bg-white border border-[#E7E3F0] rounded-2xl p-6">
            <h3 className="font-display text-base font-bold text-[#28243A]">
              Required Skills Benchmark
            </h3>
            <p className="mt-1 text-xs text-[#5E5873] mb-4">
              Matched against your live EduMate skill ratings
            </p>
            <div className="space-y-3">
              {activeTrack.requiredSkills.map((req) => {
                const match = state.skills.find(
                  (s) => s.name.toLowerCase() === req.name.toLowerCase()
                );
                const current = match ? match.currentLevel : 55;
                const met = current >= req.target;
                return (
                  <div key={req.name} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-[#28243A]">{req.name}</span>
                      <span className="font-mono tabular-nums text-[#5E5873]">
                        {current}% / {req.target}% {met ? '· Ready' : ''}
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-[#FAF9FC] border border-[#E7E3F0] overflow-hidden">
                      <div
                        className={`h-full rounded-full ${met ? 'bg-[#28243A]' : 'bg-[#F98AC7]'}`}
                        style={{ width: `${Math.min(100, current)}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Suggested Projects */}
          <div className="bg-white border border-[#E7E3F0] rounded-2xl p-6">
            <h3 className="font-display text-base font-bold text-[#28243A]">
              Suggested Portfolio Projects
            </h3>
            <div className="mt-4 space-y-4">
              {activeTrack.suggestedProjects.map((proj) => {
                const alreadyAdded = state.projects.some(
                  (p) => p.title.toLowerCase() === proj.title.toLowerCase()
                );
                return (
                  <div
                    key={proj.title}
                    className="p-4 rounded-xl bg-[#FAF9FC] border border-[#E7E3F0]"
                  >
                    <h4 className="font-display text-sm font-bold text-[#28243A]">{proj.title}</h4>
                    <p className="mt-1 text-xs text-[#5E5873] leading-relaxed">{proj.description}</p>
                    <p className="mt-2 text-xs text-[#5E5873]">
                      Stack: {proj.techStack.join(' · ')}
                    </p>
                    <button
                      type="button"
                      disabled={alreadyAdded}
                      onClick={() => onAdoptSuggestedProject(proj)}
                      className="mt-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#28243A] text-white text-xs font-semibold hover:bg-[#383250] disabled:opacity-50 disabled:cursor-default cursor-pointer"
                    >
                      <FolderPlus className="w-3.5 h-3.5 text-[#F98AC7]" />
                      <span>{alreadyAdded ? 'In Portfolio' : 'Add to Portfolio'}</span>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </div>

      {/* Interview Preparation */}
      <section className="bg-white border border-[#E7E3F0] rounded-2xl p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
          <div>
            <h3 className="font-display text-base font-bold text-[#28243A]">
              Interview Preparation Checklist
            </h3>
            <p className="text-xs text-[#5E5873]">
              Mark topics practiced or launch a live mock drill with Gemini AI
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {activeTrack.interviewTopics.map((topic) => (
            <div
              key={topic.id}
              className="p-4 rounded-xl border border-[#E7E3F0] bg-[#FAF9FC] flex flex-col justify-between gap-3"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-[#B42375]">{topic.type}</span>
                  <button
                    type="button"
                    onClick={() => onToggleInterviewTopic(activeTrack.id, topic.id)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#28243A] cursor-pointer"
                  >
                    {topic.practiced ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-[#B42375]" />
                        <span>Practiced</span>
                      </>
                    ) : (
                      <>
                        <Circle className="w-4 h-4 text-[#5E5873]" />
                        <span>Mark Practiced</span>
                      </>
                    )}
                  </button>
                </div>
                <h4 className="mt-1.5 font-display text-sm font-bold text-[#28243A]">
                  {topic.topic}
                </h4>
                <p className="mt-1 text-xs text-[#5E5873] leading-relaxed">
                  “{topic.sampleQuestion}”
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  onPracticeInterviewWithAI(
                    `Coach me on this ${topic.type} interview question for a ${activeTrack.title} role: "${topic.sampleQuestion}". Give me a structured framework to answer it well, then ask me a follow-up.`
                  )
                }
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#28243A] hover:text-[#B42375] cursor-pointer self-start"
              >
                <MessageSquareText className="w-3.5 h-3.5" />
                <span>Practice with AI Coach →</span>
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
