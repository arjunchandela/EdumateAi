import React, { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  Bot,
  Eraser,
  Info,
  Loader2,
  Send,
  User,
} from 'lucide-react';
import { AIMode, AppState, ChatMessage } from '../types';
import { fetchAIStatus, sendAIChatMessage } from '../services/aiService';

interface AIAssistantPageProps {
  state: AppState;
  prefilledPrompt: string | null;
  onConsumePrefilledPrompt: () => void;
  onAppendMessages: (messages: ChatMessage[]) => void;
  onClearChat: () => void;
  onNotify: (msg: string, tone?: 'success' | 'info' | 'error') => void;
}

const AI_MODES: {
  id: AIMode;
  label: string;
  description: string;
  prompts: string[];
}[] = [
  {
    id: 'learning',
    label: 'Learning Assistant',
    description: 'Explain complex academic concepts clearly with examples.',
    prompts: [
      'Explain Transformer multi-head self-attention in simple intuitive steps.',
      'Compare dynamic programming memoization vs. tabulation with a graph example.',
      'How does LayerNorm differ from BatchNorm in deep neural networks?',
    ],
  },
  {
    id: 'career',
    label: 'Career Guidance',
    description: 'Recommend career paths aligned with your MCA skills.',
    prompts: [
      'Which AI engineering roles best fit my current React + PyTorch profile?',
      'How should I position my KIET MCA projects for product startups vs. MNCs?',
    ],
  },
  {
    id: 'skill-gap',
    label: 'Skill Gap Analysis',
    description: 'Identify missing competencies and build a remediation plan.',
    prompts: [
      'Analyze my top 3 skill gaps for AI / ML Engineer and give a 4-week plan.',
      'How do I bridge my System Design & APIs gap quickly?',
    ],
  },
  {
    id: 'projects',
    label: 'Project Ideas',
    description: 'Generate portfolio-grade projects matched to your level.',
    prompts: [
      'Suggest 2 capstone-ready GenAI projects I can build in 3 weeks.',
      'What architecture improvements would make EduMate AI stand out in viva?',
    ],
  },
  {
    id: 'study-plan',
    label: 'Study Planner',
    description: 'Create structured daily and weekly study schedules.',
    prompts: [
      'Create a balanced 7-day study schedule covering DSA, Transformers, and project work.',
      'Design a 2-hour daily evening routine before semester exams.',
    ],
  },
  {
    id: 'interview',
    label: 'Interview Prep',
    description: 'Practice role-specific technical and behavioral questions.',
    prompts: [
      'Ask me a realistic technical interview question on RAG & LLM latency.',
      'Give me 3 MCA fresher behavioral questions with STAR answer tips.',
    ],
  },
  {
    id: 'recommendations',
    label: 'Next Steps',
    description: 'Synthesize your courses, projects, and goals into priorities.',
    prompts: [
      'Review my current progress and recommend my top 3 actions this week.',
      'What will raise my Career Readiness Score from current level to 85%?',
    ],
  },
];

function renderFormattedText(text: string) {
  const lines = text.split('\n');
  return lines.map((line, idx) => {
    const parts = line.split(/(\*\*[^*]+\*\*)/g);
    const rendered = parts.map((part, pIdx) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return (
          <strong key={pIdx} className="font-semibold text-[#28243A]">
            {part.slice(2, -2)}
          </strong>
        );
      }
      return <React.Fragment key={pIdx}>{part}</React.Fragment>;
    });

    if (line.trim().startsWith('- ') || line.trim().startsWith('* ')) {
      return (
        <li key={idx} className="ml-4 list-disc">
          {rendered}
        </li>
      );
    }
    return (
      <p key={idx} className={line.trim() === '' ? 'h-2' : ''}>
        {rendered}
      </p>
    );
  });
}

export const AIAssistantPage: React.FC<AIAssistantPageProps> = ({
  state,
  prefilledPrompt,
  onConsumePrefilledPrompt,
  onAppendMessages,
  onClearChat,
  onNotify,
}) => {
  const [activeMode, setActiveMode] = useState<AIMode>('learning');
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorBanner, setErrorBanner] = useState<string | null>(null);
  const [aiStatus, setAiStatus] = useState<{ checked: boolean; configured: boolean; model: string }>({
    checked: false,
    configured: false,
    model: 'gemini-4-hydrogen',
  });

  const scrollEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    fetchAIStatus().then((res) => {
      setAiStatus({ checked: true, configured: res.configured, model: res.model });
    });
  }, []);

  useEffect(() => {
    if (prefilledPrompt) {
      setActiveMode('interview');
      setInput(prefilledPrompt);
      onConsumePrefilledPrompt();
    }
  }, [prefilledPrompt, onConsumePrefilledPrompt]);

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [state.chatHistory.length, loading]);

  const currentModeConfig = AI_MODES.find((m) => m.id === activeMode) || AI_MODES[0];

  const handleSend = async (promptText?: string) => {
    const trimmed = (promptText ?? input).trim();
    if (!trimmed || loading) return;

    setErrorBanner(null);
    const userMsg: ChatMessage = {
      id: `msg-u-${Date.now()}`,
      role: 'user',
      content: trimmed,
      mode: activeMode,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    onAppendMessages([userMsg]);
    if (!promptText) setInput('');
    setLoading(true);

    try {
      const result = await sendAIChatMessage(activeMode, trimmed, state.chatHistory, state);
      const assistantMsg: ChatMessage = {
        id: `msg-a-${Date.now() + 1}`,
        role: 'assistant',
        content: result.reply,
        mode: activeMode,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isDemo: result.isDemo,
      };
      onAppendMessages([assistantMsg]);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unable to complete AI request.';
      setErrorBanner(message);
      onNotify(message, 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left Rail: 7 AI Capability Modes */}
      <aside className="lg:col-span-4 bg-white border border-[#E7E3F0] rounded-2xl p-5 space-y-4">
        <div>
          <h2 className="font-display text-base font-bold text-[#28243A]">AI Mentoring Modes</h2>
          <p className="mt-1 text-xs text-[#5E5873]">
            Select a specialized advisor mode grounded in {state.profile.name.split(' ')[0]}’s
            profile
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
          {AI_MODES.map((m) => {
            const active = m.id === activeMode;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setActiveMode(m.id)}
                className={`text-left p-3 rounded-xl border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#FFF0F7] border-[#F98AC7] text-[#28243A]'
                    : 'bg-[#FAF9FC] border-[#E7E3F0] text-[#5E5873] hover:bg-white hover:text-[#28243A]'
                }`}
              >
                <p className="font-display text-sm font-bold text-[#28243A]">{m.label}</p>
                <p className="mt-0.5 text-xs text-[#5E5873]">{m.description}</p>
              </button>
            );
          })}
        </div>
      </aside>

      {/* Right Main Chat Interface */}
      <section className="lg:col-span-8 bg-white border border-[#E7E3F0] rounded-2xl flex flex-col min-h-[600px] max-h-[78vh]">
        {/* Chat Header */}
        <div className="px-5 py-4 border-b border-[#E7E3F0] flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-display text-base font-bold text-[#28243A]">
                {currentModeConfig.label}
              </h2>
              <span className="text-xs text-[#5E5873]">
                · {aiStatus.checked ? (aiStatus.configured ? `Live Gemini (${aiStatus.model})` : 'Demo Mode') : 'Checking AI status...'}
              </span>
            </div>
            <p className="text-xs text-[#5E5873]">{currentModeConfig.description}</p>
          </div>

          <button
            type="button"
            onClick={() => {
              onClearChat();
              onNotify('Conversation cleared', 'info');
            }}
            disabled={state.chatHistory.length === 0}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E7E3F0] text-xs font-semibold text-[#5E5873] hover:text-[#28243A] hover:bg-[#FAF9FC] disabled:opacity-40 cursor-pointer"
          >
            <Eraser className="w-3.5 h-3.5" />
            <span>Clear Chat</span>
          </button>
        </div>

        {/* Transparent Demo Mode Notice when server key is not set */}
        {aiStatus.checked && !aiStatus.configured && (
          <div className="mx-5 mt-4 rounded-xl bg-[#EEE9FF]/75 border border-[#E7E3F0] p-3.5 flex items-start gap-2.5 text-xs text-[#28243A]">
            <Info className="w-4 h-4 text-[#B42375] shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold">Demo Mode Active:</span> No live{' '}
              <code className="font-mono">GEMINI_API_KEY</code> is configured on the server right
              now. Responses below are clearly labelled local previews using your student context.
              Add a key in AI Studio Secrets to enable live Gemini inference.
            </div>
          </div>
        )}

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {state.chatHistory.length === 0 ? (
            <div className="py-10 text-center max-w-lg mx-auto">
              <div className="w-12 h-12 rounded-2xl bg-[#FFF0F7] border border-[#F98AC7]/50 flex items-center justify-center mx-auto">
                <Bot className="w-6 h-6 text-[#B42375]" />
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-[#28243A]">
                Start a session with EduMate AI
              </h3>
              <p className="mt-1.5 text-sm text-[#5E5873]">
                Try one of the suggested prompts below for{' '}
                <span className="font-semibold text-[#28243A]">{currentModeConfig.label}</span>, or
                ask anything about your courses, skills, or projects.
              </p>

              <div className="mt-6 flex flex-col gap-2 text-left">
                {currentModeConfig.prompts.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => handleSend(prompt)}
                    className="px-4 py-3 rounded-xl bg-[#FAF9FC] border border-[#E7E3F0] hover:bg-[#FFF0F7]/70 hover:border-[#F98AC7] text-xs sm:text-sm text-[#28243A] font-medium transition-colors cursor-pointer"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            state.chatHistory.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}
                >
                  {!isUser && (
                    <div className="w-8 h-8 rounded-xl bg-[#28243A] text-[#F98AC7] flex items-center justify-center shrink-0 mt-0.5">
                      <Bot className="w-4 h-4" />
                    </div>
                  )}

                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                      isUser
                        ? 'bg-[#28243A] text-white'
                        : 'bg-[#FAF9FC] border border-[#E7E3F0] text-[#28243A]'
                    }`}
                  >
                    {isUser ? (
                      <p className="whitespace-pre-wrap">{msg.content}</p>
                    ) : (
                      <div className="space-y-1.5">{renderFormattedText(msg.content)}</div>
                    )}
                    <p
                      className={`mt-2 text-[11px] ${
                        isUser ? 'text-white/70' : 'text-[#5E5873]'
                      }`}
                    >
                      {msg.mode} · {msg.timestamp}
                      {msg.isDemo ? ' · Demo Preview' : ''}
                    </p>
                  </div>

                  {isUser && (
                    <div className="w-8 h-8 rounded-xl bg-[#EEE9FF] text-[#28243A] flex items-center justify-center shrink-0 mt-0.5">
                      <User className="w-4 h-4" />
                    </div>
                  )}
                </div>
              );
            })
          )}

          {loading && (
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-[#28243A] text-[#F98AC7] flex items-center justify-center shrink-0">
                <Bot className="w-4 h-4" />
              </div>
              <div className="px-4 py-3 rounded-2xl bg-[#FAF9FC] border border-[#E7E3F0] text-xs text-[#5E5873] inline-flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin text-[#B42375]" />
                <span>Analyzing your student context...</span>
              </div>
            </div>
          )}

          {errorBanner && (
            <div
              role="alert"
              className="rounded-xl bg-[#FEF2F2] border border-[#FECACA] px-4 py-3 text-xs text-[#7F1D1D] flex items-center gap-2"
            >
              <AlertTriangle className="w-4 h-4 shrink-0 text-[#DC2626]" />
              <span>{errorBanner}</span>
            </div>
          )}

          <div ref={scrollEndRef} />
        </div>

        {/* Suggested Prompt Chips when chat is active */}
        {state.chatHistory.length > 0 && (
          <div className="px-5 py-2 border-t border-[#E7E3F0] bg-[#FAF9FC] flex items-center gap-2 overflow-x-auto">
            {currentModeConfig.prompts.map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => handleSend(chip)}
                disabled={loading}
                className="px-3 py-1.5 rounded-lg bg-white border border-[#E7E3F0] hover:border-[#F98AC7] text-xs text-[#28243A] whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
              >
                {chip}
              </button>
            ))}
          </div>
        )}

        {/* Composer */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="p-4 border-t border-[#E7E3F0] flex items-center gap-3"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={`Ask ${currentModeConfig.label}...`}
            aria-label="Message EduMate AI"
            className="flex-1 min-w-0 px-4 py-2.5 rounded-xl border border-[#E7E3F0] bg-[#FAF9FC] text-sm text-[#28243A] focus:outline-none focus:border-[#28243A] focus:bg-white"
          />
          <button
            type="submit"
            disabled={!input.trim() || loading}
            aria-label="Send message"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#F98AC7] text-[#28243A] text-sm font-bold hover:bg-[#f474bb] disabled:opacity-45 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span className="hidden sm:inline">Send</span>
          </button>
        </form>
      </section>
    </div>
  );
};
