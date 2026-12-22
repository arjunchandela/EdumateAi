import React from 'react';
import { Menu, MessageSquareText } from 'lucide-react';
import { AppPage } from '../types';

interface AppHeaderProps {
  currentPage: AppPage;
  onOpenMobileMenu: () => void;
  onNavigate: (page: AppPage) => void;
  studentName: string;
}

const PAGE_META: Record<AppPage, { section: string; title: string }> = {
  landing: { section: 'Overview', title: 'Platform' },
  auth: { section: 'Access', title: 'Sign In' },
  dashboard: { section: 'Workspace', title: 'Student Dashboard' },
  learning: { section: 'Growth', title: 'Learning & Skills' },
  roadmap: { section: 'Strategy', title: 'Career Roadmap' },
  portfolio: { section: 'Evidence', title: 'Projects & Portfolio' },
  analytics: { section: 'Insights', title: 'Progress Analytics' },
  'ai-assistant': { section: 'Mentorship', title: 'EduMate AI Assistant' },
  profile: { section: 'Account', title: 'Student Profile' },
};

export const AppHeader: React.FC<AppHeaderProps> = ({
  currentPage,
  onOpenMobileMenu,
  onNavigate,
  studentName,
}) => {
  const meta = PAGE_META[currentPage];

  return (
    <header className="sticky top-0 z-30 bg-[#FAF9FC]/90 backdrop-blur-md border-b border-[#E7E3F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open navigation menu"
            className="lg:hidden p-2 -ml-2 rounded-lg text-[#28243A] hover:bg-white border border-transparent hover:border-[#E7E3F0] cursor-pointer"
          >
            <Menu className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2 text-sm min-w-0">
            <span className="hidden sm:inline text-[#5E5873] whitespace-nowrap">{studentName}</span>
            <span className="hidden sm:inline text-[#5E5873]" aria-hidden="true">
              /
            </span>
            <span className="hidden md:inline text-[#5E5873] whitespace-nowrap">{meta.section}</span>
            <span className="hidden md:inline text-[#5E5873]" aria-hidden="true">
              /
            </span>
            <h1 className="font-display font-semibold text-[#28243A] truncate">{meta.title}</h1>
          </div>
        </div>

        <div className="shrink-0">
          {currentPage !== 'ai-assistant' ? (
            <button
              type="button"
              onClick={() => onNavigate('ai-assistant')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#28243A] text-white text-xs sm:text-sm font-medium hover:bg-[#383250] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <MessageSquareText className="w-4 h-4 text-[#F98AC7]" />
              <span>Ask EduMate AI</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onNavigate('dashboard')}
              className="inline-flex items-center px-4 py-2 rounded-xl bg-white border border-[#E7E3F0] text-[#28243A] text-xs sm:text-sm font-medium hover:bg-[#FFF0F7] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Back to Dashboard
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
