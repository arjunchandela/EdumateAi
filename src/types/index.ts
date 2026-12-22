export type AppPage =
  | 'landing'
  | 'auth'
  | 'dashboard'
  | 'learning'
  | 'roadmap'
  | 'portfolio'
  | 'analytics'
  | 'ai-assistant'
  | 'profile';

export type SkillCategory =
  | 'Technical Skills'
  | 'Communication'
  | 'Problem Solving'
  | 'Professional Skills';

export type ProjectStatus = 'Completed' | 'In Progress' | 'Planned';

export type CareerGoalId =
  | 'ai-ml-engineer'
  | 'fullstack-ai-dev'
  | 'data-scientist'
  | 'mlops-cloud';

export type AIMode =
  | 'learning'
  | 'career'
  | 'skill-gap'
  | 'projects'
  | 'study-plan'
  | 'interview'
  | 'recommendations';

export interface StudentProfile {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  university: string;
  programme: string;
  semester: string;
  guides: string[];
  teamMembers: string[];
  careerGoalId: CareerGoalId;
  careerInterests: string[];
  learningPreferences: string[];
  personalGoals: string[];
  bio: string;
}

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategory;
  currentLevel: number; // 0-100
  targetLevel: number; // 0-100
  lastAssessed: string;
}

export interface CourseModule {
  id: string;
  title: string;
  completed: boolean;
  durationMins: number;
}

export interface CourseItem {
  id: string;
  title: string;
  provider: string;
  category: SkillCategory;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  durationHours: number;
  progress: number; // 0-100
  description: string;
  skillsCovered: string[];
  modules: CourseModule[];
  recommended?: boolean;
}

export interface AssessmentQuestion {
  id: string;
  category: SkillCategory;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface CareerMilestone {
  id: string;
  title: string;
  phase: string;
  timeline: string;
  completed: boolean;
  requiredSkills: string[];
  deliverable: string;
}

export interface InterviewTopic {
  id: string;
  topic: string;
  type: 'Technical' | 'System Design' | 'Behavioral';
  practiced: boolean;
  sampleQuestion: string;
}

export interface CareerGoalTrack {
  id: CareerGoalId;
  title: string;
  summary: string;
  targetSalaryBand: string;
  keyRoles: string[];
  requiredSkills: { name: string; target: number }[];
  suggestedProjects: {
    title: string;
    description: string;
    techStack: string[];
    skills: string[];
  }[];
  milestones: CareerMilestone[];
  interviewTopics: InterviewTopic[];
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  skillsDemonstrated: string[];
  status: ProjectStatus;
  evidenceSummary: string;
  liveUrl: string;
  repoUrl: string;
  thumbnailUrl?: string;
  updatedAt: string;
}

export interface StudyTask {
  id: string;
  title: string;
  dueDate: string;
  category: SkillCategory;
  completed: boolean;
  priority: 'High' | 'Medium' | 'Low';
}

export interface ActivityEvent {
  id: string;
  title: string;
  detail: string;
  timestamp: string;
  type: 'course' | 'project' | 'skill' | 'milestone' | 'ai';
}

export interface WeeklyMetric {
  day: string;
  studyHours: number;
  tasksCompleted: number;
  skillPoints: number;
}

export interface MonthlyProgressMetric {
  month: string;
  learningProgress: number;
  readinessScore: number;
  projectsShipped: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  mode: AIMode;
  timestamp: string;
  isDemo?: boolean;
}

export interface AppState {
  isAuthenticated: boolean;
  isDemoAuth: boolean;
  profile: StudentProfile;
  skills: SkillItem[];
  courses: CourseItem[];
  projects: ProjectItem[];
  tasks: StudyTask[];
  activities: ActivityEvent[];
  careerTracks: Record<CareerGoalId, CareerGoalTrack>;
  weeklyMetrics: WeeklyMetric[];
  monthlyMetrics: MonthlyProgressMetric[];
  chatHistory: ChatMessage[];
}
