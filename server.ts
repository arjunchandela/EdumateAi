import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const MODEL_NAME = 'gemini-4-hydrogen';

function createGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

const MODE_INSTRUCTIONS: Record<string, string> = {
  learning:
    'You are the EduMate AI Learning Assistant. Explain complex university computer science and AI concepts clearly using intuitive analogies, concise step-by-step breakdowns, and a quick self-check question at the end.',
  career:
    'You are the EduMate AI Career Strategist. Recommend concrete career trajectories, entry roles, and growth milestones tailored to the student’s MCA AI Fundamentals degree, current skills, and project portfolio.',
  'skill-gap':
    'You are the EduMate AI Skill-Gap Analyst. Compare the student’s current technical, problem-solving, communication, and professional skills against their target career role, pinpoint the top 3 gaps, and give a concrete 4-week action plan.',
  projects:
    'You are the EduMate AI Project Architect. Propose 2–3 high-impact, portfolio-ready software or AI projects calibrated to the student’s current skill level, including tech stack, core architecture, and portfolio evidence deliverables.',
  'study-plan':
    'You are the EduMate AI Study Planner. Build structured, realistic daily and weekly study schedules with clear time blocks, spaced-repetition checkpoints, and measurable outcomes.',
  interview:
    'You are the EduMate AI Interview Coach. Generate targeted technical and behavioral interview questions for the student’s career goal, provide structured hints or STAR/architecture frameworks, and give constructive feedback if they share an answer.',
  recommendations:
    'You are the EduMate AI Academic Advisor. Synthesize the student’s courses, projects, career milestones, and readiness score into 3–5 prioritized, immediately actionable next steps.',
};

interface ChatHistoryItem {
  role: 'user' | 'assistant';
  content: string;
}

interface StudentContextPayload {
  name?: string;
  university?: string;
  programme?: string;
  careerGoal?: string;
  readinessScore?: number;
  skills?: Array<{ name: string; category: string; level: number; target: number }>;
  projects?: Array<{ title: string; status: string; techStack: string[] }>;
  courses?: Array<{ title: string; category: string; progress: number }>;
}

async function generateWithRetry(
  ai: GoogleGenAI,
  contents: Array<{ role: 'user' | 'model'; parts: Array<{ text: string }> }>,
  systemInstruction: string,
  attempts = 2
) {
  let lastError: unknown;
  for (let i = 0; i < attempts; i++) {
    try {
      return await ai.models.generateContent({
        model: MODEL_NAME,
        contents,
        config: {
          systemInstruction,
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        },
      });
    } catch (err: unknown) {
      lastError = err;
      const status = (err as { status?: number })?.status;
      if (status && status >= 400 && status < 500 && status !== 429) {
        throw err;
      }
      if (i < attempts - 1) {
        await new Promise((r) => setTimeout(r, 600 * (i + 1)));
      }
    }
  }
  throw lastError;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, service: 'edumate-ai' });
  });

  app.get('/api/ai/status', (_req, res) => {
    const client = createGeminiClient();
    res.json({
      configured: Boolean(client),
      model: MODEL_NAME,
    });
  });

  app.post('/api/ai/chat', async (req, res) => {
    const client = createGeminiClient();
    if (!client) {
      res.status(503).json({
        error: 'GEMINI_NOT_CONFIGURED',
        message: 'Gemini API credentials are not configured on the server.',
      });
      return;
    }

    const {
      mode = 'learning',
      message,
      history = [],
      studentContext,
    } = req.body as {
      mode?: string;
      message?: string;
      history?: ChatHistoryItem[];
      studentContext?: StudentContextPayload;
    };

    if (!message || typeof message !== 'string' || !message.trim()) {
      res.status(400).json({
        error: 'INVALID_INPUT',
        message: 'A non-empty message is required.',
      });
      return;
    }

    const baseInstruction = MODE_INSTRUCTIONS[mode] || MODE_INSTRUCTIONS.learning;
    const contextSummary = studentContext
      ? `\n\nStudent Profile Context:\n- Name: ${studentContext.name || 'Student'}\n- Institution: ${studentContext.university || 'University'}\n- Programme: ${studentContext.programme || 'MCA'}\n- Target Career Goal: ${studentContext.careerGoal || 'AI / ML Engineer'}\n- Current Career Readiness Score: ${studentContext.readinessScore ?? 0}%\n- Skills: ${(studentContext.skills || []).map((s) => `${s.name} (${s.level}% vs ${s.target}% target)`).join(', ')}\n- Courses: ${(studentContext.courses || []).map((c) => `${c.title} (${c.progress}%)`).join(', ')}\n- Portfolio Projects: ${(studentContext.projects || []).map((p) => `${p.title} [${p.status}]`).join(', ')}`
      : '';

    const systemInstruction = `${baseInstruction}\nKeep responses well-structured with concise headings, bullet points, and clear next actions tailored to this student.${contextSummary}`;

    const sanitizedHistory = (Array.isArray(history) ? history : [])
      .slice(-10)
      .filter((item) => item && typeof item.content === 'string' && item.content.trim().length > 0)
      .map((item) => ({
        role: (item.role === 'assistant' ? 'model' : 'user') as 'user' | 'model',
        parts: [{ text: item.content }],
      }));

    const contents = [
      ...sanitizedHistory,
      { role: 'user' as const, parts: [{ text: message.trim() }] },
    ];

    try {
      const response = await generateWithRetry(client, contents, systemInstruction);
      const reply = response.text?.trim();
      if (!reply) {
        res.status(502).json({
          error: 'EMPTY_RESPONSE',
          message: 'Gemini returned an empty response. Please try rephrasing your question.',
        });
        return;
      }
      res.json({
        reply,
        model: MODEL_NAME,
      });
    } catch (err: unknown) {
      const status = (err as { status?: number })?.status || 500;
      const errMessage = err instanceof Error ? err.message : 'Unexpected Gemini API error.';

      if (status === 429) {
        res.status(429).json({
          error: 'RATE_LIMITED',
          message: 'Gemini API rate limit reached. Please wait a few seconds and try again.',
        });
        return;
      }

      if (status === 503 || errMessage.includes('503') || errMessage.includes('UNAVAILABLE')) {
        res.status(503).json({
          error: 'MODEL_BUSY',
          message: 'The Gemini model is experiencing temporary high demand. Please retry in a few seconds.',
        });
        return;
      }

      if (status === 401 || status === 403) {
        res.status(status).json({
          error: 'API_KEY_INVALID',
          message: 'Gemini API authentication failed. Please verify the configured GEMINI_API_KEY in Settings > Secrets.',
        });
        return;
      }

      res.status(500).json({
        error: 'GEMINI_ERROR',
        message: 'Unable to reach Gemini AI right now. Please try again shortly.',
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`EduMate AI server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start EduMate AI server:', err);
  process.exit(1);
});
