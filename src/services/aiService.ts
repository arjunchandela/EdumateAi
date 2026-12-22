import { AIMode, AppState, ChatMessage } from '../types';
import { computeReadinessMetrics } from './storage';

export interface AIStatusResponse {
  configured: boolean;
  model: string;
}

export interface AIChatResult {
  reply: string;
  isDemo: boolean;
  model?: string;
  errorReason?: string;
}

export async function fetchAIStatus(): Promise<AIStatusResponse> {
  try {
    const res = await fetch('/api/ai/status');
    if (!res.ok) {
      return { configured: false, model: 'demo-preview' };
    }
    return (await res.json()) as AIStatusResponse;
  } catch {
    return { configured: false, model: 'demo-preview' };
  }
}

function buildDemoFallbackReply(mode: AIMode, message: string, state: AppState): string {
  const { profile, skills, projects, courses } = state;
  const track = state.careerTracks[profile.careerGoalId];
  const metrics = computeReadinessMetrics(state);
  const topGaps = [...skills]
    .map((s) => ({ ...s, gap: Math.max(0, s.targetLevel - s.currentLevel) }))
    .sort((a, b) => b.gap - a.gap)
    .slice(0, 3);

  const header = `[Demo Mode Preview — Live Gemini API key is not configured on the server]\n\n`;

  switch (mode) {
    case 'skill-gap':
      return `${header}**Skill-Gap Snapshot for ${profile.name} (${track.title})**\n\nBased on your current proficiency vs. ${track.title} benchmarks (Readiness: ${metrics.careerReadinessScore}%):\n\n1. **${topGaps[0]?.name || 'Deep Learning & Transformers'}** — Current ${topGaps[0]?.currentLevel ?? 66}% vs. Target ${topGaps[0]?.targetLevel ?? 82}% (Gap: ${topGaps[0]?.gap ?? 16}%)\n2. **${topGaps[1]?.name || 'Data Structures & Algorithms'}** — Current ${topGaps[1]?.currentLevel ?? 68}% vs. Target ${topGaps[1]?.targetLevel ?? 85}% (Gap: ${topGaps[1]?.gap ?? 17}%)\n3. **${topGaps[2]?.name || 'System Design & APIs'}** — Current ${topGaps[2]?.currentLevel ?? 62}% vs. Target ${topGaps[2]?.targetLevel ?? 78}% (Gap: ${topGaps[2]?.gap ?? 16}%)\n\n**Next 14-Day Action Plan:**\n- Finish the remaining module in *${courses[0]?.title || 'Neural Networks & Transformers'}*.\n- Complete 10 graph & dynamic programming problems.\n- Document API retry & schema validation in your *${projects[0]?.title || 'EduMate AI'}* repo.`;

    case 'career':
      return `${header}**Career Guidance for ${profile.name}**\n\nTarget Track: **${track.title}** (${track.targetSalaryBand})\n\nYour strongest differentiator right now is combining **TypeScript & React (81%)** with **Python & PyTorch (78%)**—making you competitive for both **Applied AI Engineer** and **Full-Stack AI Developer** roles.\n\n**Recommended Milestones:**\n- Complete Milestone 3 (*Applied LLM & RAG App*) with real evaluation metrics.\n- Practice 2 system design interviews focusing on RAG latency & rate-limit handling.`;

    case 'projects':
      return `${header}**Tailored Portfolio Project Ideas**\n\n1. **Academic Citation-Grounded RAG Study Assistant**\n   - *Why it fits:* Bridges your Prompt & RAG Architecture (71%) gap directly.\n   - *Stack:* Python, FastAPI, Gemini Embeddings, React, TypeScript.\n   - *Evidence:* Measure answer faithfulness across 25 MCA syllabus PDFs.\n\n2. **Placement DSA Pattern & Complexity Coach**\n   - *Why it fits:* Reinforces Data Structures & Algorithms (68%) while expanding your portfolio.\n   - *Evidence:* Deploy live demo with test-case benchmarks.`;

    case 'study-plan':
      return `${header}**Weekly Study Sprint for ${profile.programme}**\n\n- **Mon / Wed (7:00–8:30 PM):** Data Structures & Algorithms — 2 timed medium problems + complexity notes.\n- **Tue / Thu (7:00–8:30 PM):** Neural Networks & Transformer Fine-Tuning lab exercises.\n- **Friday (6:00–7:30 PM):** EduMate AI team sync (Ankur, Aakshat, Arnav, Arjun) & GitHub PR reviews.\n- **Saturday (10:00 AM–1:00 PM):** Portfolio build + mock viva defense prep.`;

    case 'interview':
      return `${header}**Interview Practice Prompt (${track.title})**\n\n**Question:** *When deploying an AI assistant for 2,000 university students, how do you protect API credentials, handle rate-limit bursts, and prevent hallucinated academic advice?*\n\n**Evaluation Rubric:**\n- Server-side proxy architecture (never expose secrets in client bundles).\n- Exponential backoff + transparent fallback states.\n- Grounding prompts with student syllabus context and citing sources.`;

    case 'recommendations':
      return `${header}**Prioritized Next Steps for ${profile.name}**\n\n1. **Highest ROI Skill:** Raise *Data Structures & Algorithms* from 68% to 78% via the Dynamic Programming module.\n2. **Portfolio Evidence:** Mark *EduMate AI* Phase 3 deliverables with live deployment screenshots and viva notes.\n3. **Career Readiness:** Practicing the 2 remaining interview topics in your roadmap will push your readiness score past **82%**.`;

    case 'learning':
    default:
      return `${header}**Concept Breakdown: "${message.slice(0, 70)}${message.length > 70 ? '...' : ''}"**\n\nThink of this concept in three layers:\n1. **Core Intuition:** Break the problem into inputs, state transformation, and measurable output.\n2. **Practical MCA Context:** Connect it directly to how your *${courses[0]?.title || 'AI Fundamentals'}* coursework models data.\n3. **Quick Check:** Try explaining the main trade-off in 2 sentences without looking at notes.\n\n*Connect a valid \`GEMINI_API_KEY\` in AI Studio Secrets to unlock full live Gemini responses.*`;
  }
}

export async function sendAIChatMessage(
  mode: AIMode,
  message: string,
  history: ChatMessage[],
  state: AppState
): Promise<AIChatResult> {
  const metrics = computeReadinessMetrics(state);
  const track = state.careerTracks[state.profile.careerGoalId];

  const payload = {
    mode,
    message,
    history: history.slice(-8).map((m) => ({
      role: m.role,
      content: m.content,
    })),
    studentContext: {
      name: state.profile.name,
      university: state.profile.university,
      programme: state.profile.programme,
      careerGoal: track.title,
      readinessScore: metrics.careerReadinessScore,
      skills: state.skills.map((s) => ({
        name: s.name,
        category: s.category,
        level: s.currentLevel,
        target: s.targetLevel,
      })),
      projects: state.projects.map((p) => ({
        title: p.title,
        status: p.status,
        techStack: p.techStack,
      })),
      courses: state.courses.map((c) => ({
        title: c.title,
        category: c.category,
        progress: c.progress,
      })),
    },
  };

  try {
    const res = await fetch('/api/ai/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    const data = (await res.json()) as {
      reply?: string;
      model?: string;
      error?: string;
      message?: string;
    };

    if (res.status === 503 && data.error === 'GEMINI_NOT_CONFIGURED') {
      return {
        reply: buildDemoFallbackReply(mode, message, state),
        isDemo: true,
        errorReason: 'GEMINI_NOT_CONFIGURED',
      };
    }

    if (!res.ok || !data.reply) {
      throw new Error(data.message || 'Unable to reach Gemini AI service.');
    }

    return {
      reply: data.reply,
      isDemo: false,
      model: data.model,
    };
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Network error';
    if (msg.includes('Failed to fetch') || msg.includes('NetworkError')) {
      return {
        reply: buildDemoFallbackReply(mode, message, state),
        isDemo: true,
        errorReason: 'SERVER_UNREACHABLE',
      };
    }
    throw err;
  }
}
