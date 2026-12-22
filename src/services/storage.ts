import { INITIAL_APP_STATE } from '../data/seedData';
import { AppState } from '../types';

const STORAGE_KEY = 'edumate_ai_state_v1';

export function loadAppState(): AppState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_APP_STATE;
    const parsed = JSON.parse(raw) as Partial<AppState>;
    return {
      ...INITIAL_APP_STATE,
      ...parsed,
      profile: {
        ...INITIAL_APP_STATE.profile,
        ...(parsed.profile || {}),
      },
      careerTracks: {
        ...INITIAL_APP_STATE.careerTracks,
        ...(parsed.careerTracks || {}),
      },
    };
  } catch {
    return INITIAL_APP_STATE;
  }
}

export function saveAppState(state: AppState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function resetAppState(): AppState {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
  return INITIAL_APP_STATE;
}

export function computeReadinessMetrics(state: AppState) {
  const avgSkill =
    state.skills.length > 0
      ? Math.round(
          state.skills.reduce((acc, s) => acc + Math.min(100, (s.currentLevel / s.targetLevel) * 100), 0) /
            state.skills.length
        )
      : 0;

  const avgCourseProgress =
    state.courses.length > 0
      ? Math.round(state.courses.reduce((acc, c) => acc + c.progress, 0) / state.courses.length)
      : 0;

  const completedProjects = state.projects.filter((p) => p.status === 'Completed').length;
  const activeTrack = state.careerTracks[state.profile.careerGoalId];
  const completedMilestones = activeTrack
    ? activeTrack.milestones.filter((m) => m.completed).length
    : 0;
  const totalMilestones = activeTrack ? activeTrack.milestones.length : 1;
  const milestoneRatio = Math.round((completedMilestones / Math.max(1, totalMilestones)) * 100);

  const projectScore = Math.min(100, completedProjects * 30 + (state.projects.length - completedProjects) * 15);

  const careerReadinessScore = Math.min(
    99,
    Math.round(avgSkill * 0.4 + avgCourseProgress * 0.25 + milestoneRatio * 0.2 + projectScore * 0.15)
  );

  return {
    avgSkill,
    avgCourseProgress,
    completedProjects,
    completedMilestones,
    totalMilestones,
    milestoneRatio,
    careerReadinessScore,
  };
}
