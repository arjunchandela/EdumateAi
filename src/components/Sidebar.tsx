import React from 'react';
import {
  LayoutDashboard,
  BookOpen,
  Compass,
  FolderKanban,
  BarChart3,
  MessageSquareText,
  UserCircle,
  LogOut,
  X,
  Home,
} from 'lucide-react';
import { AppPage, StudentProfile } from '../types';
import { BrandMark } from './BrandMark';

interface SidebarProps {
  currentPage: AppPage;
  onNavigate: (page: AppPage) => void;
  onLogout: () => void;
  profile: StudentProfile;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  readinessScore: number;
}

const NAV_ITEMS: { id: AppPage; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'learning', label: 'Learning & Skills', icon: BookOpen },
  { id: 'roadmap', label: 'Career Roadmap', icon: Compass },
  { id: 'portfolio', label: 'Projects & Portfolio', icon: FolderKanban },
  { id: 'analytics', label: 'Progress Analytics', icon: BarChart3 },
  { id: 'ai-assistant', label: 'AI Assistant', icon: MessageSquareText },
  { id: 'profile', label: 'Student Profile', icon: UserCircle },
];

export const Sidebar: React.FC<SidebarProps> = ({
  currentPage,
  onNavigate,
  onLogout,
  profile,
  mobileOpen,
  onCloseMobile,
  readinessScore,
}) => {
  const handleNav = (page: AppPage) => {
    onNavigate(page);
    onCloseMobile();
  };

  const navContent = (
    <div className="flex flex-col h-full bg-white border-r border-[#E7E3F0]">
      <div className="flex items-center justify-between px-5 py-5 border-b border-[#E7E3F0]">
        <BrandMark onClick={() => handleNav('dashboard')} />
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close navigation menu"
          className="lg:hidden p-2 rounded-lg text-[#5E5873] hover:bg-[#FAF9FC] hover:text-[#28243A] cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <nav aria-label="Primary Workspace Navigation" className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = currentPage === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNav(item.id)}
              aria-current={active ? 'page' : undefined}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                active
                  ? 'bg-[#FFF0F7] text-[#28243A] font-semibold'
                  : 'text-[#5E5873] hover:bg-[#FAF9FC] hover:text-[#28243A]'
              }`}
            >
              <Icon
                className={`w-[18px] h-[18px] shrink-0 ${
                  active ? 'text-[#B42375]' : 'text-[#5E5873]'
                }`}
              />
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}

        <div className="pt-3 mt-3 border-t border-[#E7E3F0]">
          <button
            type="button"
            onClick={() => handleNav('landing')}
            className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-[#5E5873] hover:bg-[#FAF9FC] hover:text-[#28243A] transition-colors whitespace-nowrap cursor-pointer"
          >
            <Home className="w-[18px] h-[18px] shrink-0 text-[#5E5873]" />
            <span>Platform Overview</span>
          </button>
        </div>
      </nav>

      <div className="p-4 border-t border-[#E7E3F0] space-y-3">
        <div className="rounded-xl bg-[#EEE9FF]/60 p-3.5">
          <div className="flex items-center justify-between text-xs text-[#5E5873]">
            <span>Career Readiness</span>
            <span className="font-mono font-semibold text-[#28243A] tabular-nums">
              {readinessScore}%
            </span>
          </div>
          <div className="mt-2 h-1.5 w-full rounded-full bg-white overflow-hidden">
            <div
              className="h-full rounded-full bg-[#28243A] transition-all duration-300"
              style={{ width: `${readinessScore}%` }}
            />
          </div>
        </div>

        <div className="flex items-center justify-between gap-2.5 pt-1">
          <button
            type="button"
            onClick={() => handleNav('profile')}
            className="flex items-center gap-2.5 min-w-0 text-left hover:opacity-85 transition-opacity cursor-pointer"
          >
            <img
              src={profile.avatarUrl}
              alt={profile.name}
              referrerPolicy="no-referrer"
              className="w-9 h-9 rounded-full object-cover border border-[#E7E3F0] shrink-0 bg-[#EEE9FF]"
            />
            <div className="min-w-0">
              <p className="text-sm font-semibold text-[#28243A] truncate">{profile.name}</p>
              <p className="text-xs text-[#5E5873] truncate">{profile.programme}</p>
            </div>
          </button>
          <button
            type="button"
            onClick={onLogout}
            title="Sign out"
            aria-label="Sign out"
            className="p-2 rounded-lg text-[#5E5873] hover:text-[#28243A] hover:bg-[#FAF9FC] transition-colors shrink-0 cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:block w-64 shrink-0 h-screen sticky top-0">
        {navContent}
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#28243A]/35 backdrop-blur-[2px]"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="relative w-72 max-w-[85vw] h-full z-10 shadow-xl">
            {navContent}
          </div>
        </div>
      )}
    </>
  );
};
