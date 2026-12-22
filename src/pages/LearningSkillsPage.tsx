import React, { useMemo, useState } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  Search,
  X,
} from 'lucide-react';
import { ASSESSMENT_BANK } from '../data/seedData';
import { AppPage, AppState, SkillCategory } from '../types';

interface LearningSkillsPageProps {
  state: AppState;
  onToggleCourseModule: (courseId: string, moduleId: string) => void;
  onCompleteAssessment: (category: SkillCategory | 'All', scorePct: number) => void;
  onNavigate: (page: AppPage) => void;
}

const CATEGORIES: ('All' | SkillCategory)[] = [
  'All',
  'Technical Skills',
  'Problem Solving',
  'Communication',
  'Professional Skills',
];

export const LearningSkillsPage: React.FC<LearningSkillsPageProps> = ({
  state,
  onToggleCourseModule,
  onCompleteAssessment,
  onNavigate,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | SkillCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedCourseId, setExpandedCourseId] = useState<string | null>(
    state.courses[0]?.id ?? null
  );

  // Assessment modal state
  const [quizOpen, setQuizOpen] = useState(false);
  const [quizCategory, setQuizCategory] = useState<'All' | SkillCategory>('All');
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const filteredCourses = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return state.courses.filter((c) => {
      const matchCat = selectedCategory === 'All' || c.category === selectedCategory;
      const matchQuery =
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.skillsCovered.some((s) => s.toLowerCase().includes(q));
      return matchCat && matchQuery;
    });
  }, [state.courses, selectedCategory, searchQuery]);

  const filteredSkills = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return state.skills.filter((s) => {
      const matchCat = selectedCategory === 'All' || s.category === selectedCategory;
      const matchQuery = !q || s.name.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [state.skills, selectedCategory, searchQuery]);

  const quizQuestions = useMemo(() => {
    if (quizCategory === 'All') return ASSESSMENT_BANK;
    const filtered = ASSESSMENT_BANK.filter((q) => q.category === quizCategory);
    return filtered.length > 0 ? filtered : ASSESSMENT_BANK;
  }, [quizCategory]);

  const startQuiz = (category: 'All' | SkillCategory) => {
    setQuizCategory(category);
    setAnswers({});
    setQuizSubmitted(false);
    setQuizOpen(true);
  };

  const handleSubmitQuiz = () => {
    const correctCount = quizQuestions.reduce(
      (acc, q) => (answers[q.id] === q.correctIndex ? acc + 1 : acc),
      0
    );
    const pct = Math.round((correctCount / Math.max(1, quizQuestions.length)) * 100);
    setQuizSubmitted(true);
    onCompleteAssessment(quizCategory, pct);
  };

  const gapSkills = [...state.skills]
    .map((s) => ({ ...s, gap: Math.max(0, s.targetLevel - s.currentLevel) }))
    .sort((a, b) => b.gap - a.gap);

  return (
    <div className="space-y-6">
      {/* Top Toolbar */}
      <section className="bg-white border border-[#E7E3F0] rounded-2xl p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h2 className="font-display text-xl font-bold text-[#28243A]">
              Learning Library & Skill-Gap Diagnostics
            </h2>
            <p className="mt-1 text-sm text-[#5E5873]">
              Track modules across Technical, Problem Solving, Communication, and Professional
              pathways.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => startQuiz(selectedCategory)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#F98AC7] text-[#28243A] text-sm font-bold hover:bg-[#f474bb] transition-colors whitespace-nowrap cursor-pointer"
            >
              <Award className="w-4 h-4" />
              <span>Run Skill Assessment</span>
            </button>
          </div>
        </div>

        {/* Filters & Search */}
        <div className="mt-5 pt-5 border-t border-[#E7E3F0] flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#FAF9FC] border border-[#E7E3F0]">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-white text-[#28243A] shadow-sm'
                    : 'text-[#5E5873] hover:text-[#28243A]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 text-[#5E5873] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter courses or skills..."
              aria-label="Filter courses or skills"
              className="w-full pl-9 pr-4 py-2 rounded-xl border border-[#E7E3F0] bg-[#FAF9FC] text-sm text-[#28243A] focus:outline-none focus:border-[#28243A] focus:bg-white"
            />
          </div>
        </div>
      </section>

      {/* Main Split: Courses Library (Left) & Skill Gap Analysis (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-base font-bold text-[#28243A]">
              Course & Pathway Library ({filteredCourses.length})
            </h3>
          </div>

          {filteredCourses.length === 0 ? (
            <div className="bg-white border border-[#E7E3F0] rounded-2xl p-8 text-center">
              <BookOpen className="w-8 h-8 text-[#5E5873] mx-auto" />
              <p className="mt-3 font-display font-semibold text-[#28243A]">
                No matching courses found
              </p>
              <p className="mt-1 text-sm text-[#5E5873]">
                Try clearing your search filter or switching skill categories.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                }}
                className="mt-4 px-4 py-2 rounded-xl bg-[#28243A] text-white text-xs font-semibold cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            filteredCourses.map((course) => {
              const isExpanded = expandedCourseId === course.id;
              return (
                <div
                  key={course.id}
                  className="bg-white border border-[#E7E3F0] rounded-2xl p-5 transition-colors"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <p className="text-xs text-[#5E5873]">
                        {course.category} · {course.level} · {course.durationHours} hrs
                      </p>
                      <h4 className="mt-1 font-display text-base font-bold text-[#28243A]">
                        {course.title}
                      </h4>
                      <p className="mt-1 text-xs text-[#5E5873]">{course.provider}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="font-mono text-sm font-bold text-[#28243A] tabular-nums">
                        {course.progress}%
                      </span>
                      <p className="text-[11px] text-[#5E5873]">complete</p>
                    </div>
                  </div>

                  <p className="mt-3 text-sm text-[#5E5873] leading-relaxed">
                    {course.description}
                  </p>

                  <div className="mt-3 h-1.5 w-full rounded-full bg-[#FAF9FC] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#F98AC7] transition-all duration-300"
                      style={{ width: `${course.progress}%` }}
                    />
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#E7E3F0] flex items-center justify-between gap-4 text-xs">
                    <span className="text-[#5E5873] truncate">
                      Skills: {course.skillsCovered.join(' · ')}
                    </span>
                    <button
                      type="button"
                      onClick={() => setExpandedCourseId(isExpanded ? null : course.id)}
                      className="inline-flex items-center gap-1 font-semibold text-[#28243A] hover:text-[#B42375] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>{isExpanded ? 'Hide Modules' : `Modules (${course.modules.length})`}</span>
                      {isExpanded ? (
                        <ChevronUp className="w-4 h-4" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )}
                    </button>
                  </div>

                  {isExpanded && (
                    <div className="mt-4 space-y-2 pt-3 border-t border-[#E7E3F0]">
                      {course.modules.map((mod) => (
                        <button
                          key={mod.id}
                          type="button"
                          onClick={() => onToggleCourseModule(course.id, mod.id)}
                          className="w-full flex items-center justify-between gap-3 p-3 rounded-xl bg-[#FAF9FC] hover:bg-[#FFF0F7]/70 text-left transition-colors cursor-pointer"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            {mod.completed ? (
                              <CheckCircle2 className="w-4 h-4 text-[#B42375] shrink-0" />
                            ) : (
                              <Circle className="w-4 h-4 text-[#5E5873] shrink-0" />
                            )}
                            <span
                              className={`text-sm truncate ${
                                mod.completed
                                  ? 'text-[#5E5873] line-through'
                                  : 'text-[#28243A] font-medium'
                              }`}
                            >
                              {mod.title}
                            </span>
                          </div>
                          <span className="text-xs font-mono text-[#5E5873] shrink-0 tabular-nums">
                            {mod.durationMins}m
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </section>

        {/* Right Column: Skill-Gap Analysis & Recommendations */}
        <section className="lg:col-span-5 space-y-5">
          <div className="bg-white border border-[#E7E3F0] rounded-2xl p-6">
            <div className="flex items-center justify-between gap-2 mb-4">
              <div>
                <h3 className="font-display text-base font-bold text-[#28243A]">
                  Skill-Gap Analysis
                </h3>
                <p className="text-xs text-[#5E5873]">
                  Current mastery vs. target role benchmark
                </p>
              </div>
              <button
                type="button"
                onClick={() => startQuiz(selectedCategory)}
                className="text-xs font-semibold text-[#B42375] hover:underline cursor-pointer whitespace-nowrap"
              >
                Re-assess →
              </button>
            </div>

            <div className="space-y-4">
              {filteredSkills.map((skill) => {
                const gap = Math.max(0, skill.targetLevel - skill.currentLevel);
                return (
                  <div key={skill.id} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-[#28243A]">{skill.name}</span>
                      <span className="font-mono text-[#5E5873] tabular-nums">
                        {skill.currentLevel}% / {skill.targetLevel}%
                      </span>
                    </div>
                    <div className="relative h-2.5 w-full rounded-full bg-[#FAF9FC] border border-[#E7E3F0] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#28243A] transition-all duration-300"
                        style={{ width: `${skill.currentLevel}%` }}
                      />
                      <div
                        className="absolute top-0 bottom-0 w-0.5 bg-[#B42375]"
                        style={{ left: `${skill.targetLevel}%` }}
                        title={`Target: ${skill.targetLevel}%`}
                      />
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-[#5E5873]">
                      <span>
                        {skill.category} · Assessed {skill.lastAssessed}
                      </span>
                      <span className={gap > 10 ? 'text-[#B42375] font-medium' : 'text-[#5E5873]'}>
                        {gap === 0 ? 'Benchmark Met' : `${gap}% gap`}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-[#EEE9FF]/60 border border-[#E7E3F0] rounded-2xl p-6">
            <h3 className="font-display text-base font-bold text-[#28243A]">
              Personalized Recommendations
            </h3>
            <p className="mt-1 text-xs text-[#5E5873]">
              Highest-impact next actions based on your skill gaps
            </p>
            <div className="mt-4 space-y-3">
              {gapSkills.slice(0, 3).map((item, idx) => (
                <div key={item.id} className="bg-white border border-[#E7E3F0] rounded-xl p-3.5">
                  <p className="text-xs font-semibold text-[#B42375]">
                    Priority 0{idx + 1} · {item.category}
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-[#28243A]">{item.name}</p>
                  <p className="mt-1 text-xs text-[#5E5873]">
                    {item.gap > 0
                      ? `Close ${item.gap}% gap to reach ${item.targetLevel}% target benchmark.`
                      : 'Target achieved — reinforce through live portfolio evidence.'}
                  </p>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={() => onNavigate('ai-assistant')}
              className="mt-4 w-full py-2.5 px-4 rounded-xl bg-[#28243A] text-white text-xs font-semibold hover:bg-[#383250] transition-colors cursor-pointer"
            >
              Generate Custom Study Plan with Gemini AI
            </button>
          </div>
        </section>
      </div>

      {/* Interactive Skill Assessment Modal */}
      {quizOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="assessment-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#28243A]/45 backdrop-blur-xs"
        >
          <div className="bg-white border border-[#E7E3F0] rounded-2xl max-w-2xl w-full max-h-[90vh] flex flex-col overflow-hidden shadow-2xl">
            <div className="px-6 py-4 border-b border-[#E7E3F0] flex items-center justify-between">
              <div>
                <h3 id="assessment-modal-title" className="font-display text-lg font-bold text-[#28243A]">
                  Skill Assessment · {quizCategory}
                </h3>
                <p className="text-xs text-[#5E5873]">
                  Answer all {quizQuestions.length} diagnostic questions to recalibrate your skill-gap matrix
                </p>
              </div>
              <button
                type="button"
                onClick={() => setQuizOpen(false)}
                aria-label="Close assessment"
                className="p-2 rounded-lg text-[#5E5873] hover:bg-[#FAF9FC] hover:text-[#28243A] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-6">
              {quizQuestions.map((q, idx) => (
                <div key={q.id} className="space-y-2.5">
                  <p className="text-xs font-medium text-[#B42375]">
                    Question {idx + 1} · {q.category}
                  </p>
                  <p className="text-sm font-semibold text-[#28243A]">{q.question}</p>
                  <div className="space-y-2">
                    {q.options.map((opt, optIdx) => {
                      const selected = answers[q.id] === optIdx;
                      const isCorrect = q.correctIndex === optIdx;
                      let optionStyle = 'border-[#E7E3F0] bg-[#FAF9FC] text-[#28243A] hover:bg-[#FFF0F7]/60';
                      if (quizSubmitted) {
                        if (isCorrect) {
                          optionStyle = 'border-[#16A34A] bg-[#F0FDF4] text-[#14532D]';
                        } else if (selected && !isCorrect) {
                          optionStyle = 'border-[#DC2626] bg-[#FEF2F2] text-[#7F1D1D]';
                        }
                      } else if (selected) {
                        optionStyle = 'border-[#28243A] bg-[#EEE9FF] text-[#28243A] font-medium';
                      }

                      return (
                        <button
                          key={optIdx}
                          type="button"
                          disabled={quizSubmitted}
                          onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                          className={`w-full text-left px-4 py-2.5 rounded-xl border text-xs sm:text-sm transition-colors cursor-pointer disabled:cursor-default ${optionStyle}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {quizSubmitted && (
                    <p className="text-xs text-[#5E5873] bg-[#FAF9FC] border border-[#E7E3F0] rounded-lg p-3">
                      <span className="font-semibold text-[#28243A]">Explanation:</span>{' '}
                      {q.explanation}
                    </p>
                  )}
                </div>
              ))}
            </div>

            <div className="px-6 py-4 border-t border-[#E7E3F0] bg-[#FAF9FC] flex items-center justify-between gap-4">
              {quizSubmitted ? (
                <>
                  <p className="text-sm font-semibold text-[#28243A] tabular-nums">
                    Score:{' '}
                    {
                      quizQuestions.filter((q) => answers[q.id] === q.correctIndex).length
                    }{' '}
                    / {quizQuestions.length} correct · Skill metrics updated!
                  </p>
                  <button
                    type="button"
                    onClick={() => setQuizOpen(false)}
                    className="px-5 py-2 rounded-xl bg-[#28243A] text-white text-sm font-semibold cursor-pointer"
                  >
                    Done
                  </button>
                </>
              ) : (
                <>
                  <span className="text-xs text-[#5E5873] tabular-nums">
                    {Object.keys(answers).length} of {quizQuestions.length} answered
                  </span>
                  <button
                    type="button"
                    disabled={Object.keys(answers).length < quizQuestions.length}
                    onClick={handleSubmitQuiz}
                    className="px-5 py-2 rounded-xl bg-[#F98AC7] text-[#28243A] text-sm font-bold hover:bg-[#f474bb] disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
                  >
                    Submit Assessment
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
