import React, { useState } from 'react';
import { RotateCcw, Save, UserPlus } from 'lucide-react';
import { ASSETS } from '../data/seedData';
import { AppState, SkillCategory, StudentProfile } from '../types';

interface ProfilePageProps {
  state: AppState;
  onSaveProfile: (updated: StudentProfile) => void;
  onAddSkill: (name: string, category: SkillCategory, level: number) => void;
  onResetDemoData: () => void;
}

export const ProfilePage: React.FC<ProfilePageProps> = ({
  state,
  onSaveProfile,
  onAddSkill,
  onResetDemoData,
}) => {
  const [form, setForm] = useState<StudentProfile>(state.profile);
  const [interestsText, setInterestsText] = useState(state.profile.careerInterests.join(', '));
  const [preferencesText, setPreferencesText] = useState(
    state.profile.learningPreferences.join(', ')
  );
  const [goalsText, setGoalsText] = useState(state.profile.personalGoals.join('\n'));
  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillCategory, setNewSkillCategory] = useState<SkillCategory>('Technical Skills');
  const [newSkillLevel, setNewSkillLevel] = useState(70);
  const [error, setError] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.name.trim().length < 2) {
      setError('Student name must be at least 2 characters.');
      return;
    }
    if (!form.university.trim() || !form.programme.trim()) {
      setError('University and course/programme are required.');
      return;
    }
    setError(null);

    const updated: StudentProfile = {
      ...form,
      name: form.name.trim(),
      university: form.university.trim(),
      programme: form.programme.trim(),
      careerInterests: interestsText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      learningPreferences: preferencesText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      personalGoals: goalsText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
    };
    onSaveProfile(updated);
  };

  const handleAddSkill = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSkillName.trim()) return;
    onAddSkill(newSkillName.trim(), newSkillCategory, newSkillLevel);
    setNewSkillName('');
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Profile Summary Card */}
        <aside className="lg:col-span-4 space-y-6">
          <div className="bg-white border border-[#E7E3F0] rounded-2xl p-6">
            <div className="flex items-center gap-4">
              <img
                src={form.avatarUrl || ASSETS.avatarAastha}
                alt={form.name}
                referrerPolicy="no-referrer"
                className="w-16 h-16 rounded-2xl object-cover border border-[#E7E3F0] bg-[#EEE9FF] shrink-0"
              />
              <div className="min-w-0">
                <h2 className="font-display text-lg font-bold text-[#28243A] truncate">
                  {form.name}
                </h2>
                <p className="text-xs text-[#B42375] font-medium truncate">{form.programme}</p>
                <p className="text-xs text-[#5E5873] truncate">{form.university}</p>
              </div>
            </div>

            <p className="mt-4 text-sm text-[#5E5873] leading-relaxed">{form.bio}</p>

            <div className="mt-5 pt-4 border-t border-[#E7E3F0] space-y-2 text-xs text-[#5E5873]">
              <p>
                <strong className="text-[#28243A]">Semester:</strong> {form.semester}
              </p>
              <p>
                <strong className="text-[#28243A]">Faculty Guides:</strong>{' '}
                {form.guides.join(' · ')}
              </p>
              <p>
                <strong className="text-[#28243A]">MCA Project Team:</strong>{' '}
                {form.teamMembers.join(', ')}
              </p>
            </div>
          </div>

          {/* Quick Add Skill */}
          <form
            onSubmit={handleAddSkill}
            className="bg-white border border-[#E7E3F0] rounded-2xl p-6 space-y-3"
          >
            <h3 className="font-display text-base font-bold text-[#28243A]">Add Tracked Skill</h3>
            <div>
              <label htmlFor="new-skill-name" className="block text-xs font-semibold text-[#28243A] mb-1">
                Skill Name
              </label>
              <input
                id="new-skill-name"
                type="text"
                value={newSkillName}
                onChange={(e) => setNewSkillName(e.target.value)}
                placeholder="e.g., Docker & Containers"
                className="w-full px-3 py-2 rounded-xl border border-[#E7E3F0] bg-[#FAF9FC] text-sm text-[#28243A] focus:outline-none focus:border-[#28243A] focus:bg-white"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="new-skill-cat" className="block text-xs font-semibold text-[#28243A] mb-1">
                  Domain
                </label>
                <select
                  id="new-skill-cat"
                  value={newSkillCategory}
                  onChange={(e) => setNewSkillCategory(e.target.value as SkillCategory)}
                  className="w-full px-2.5 py-2 rounded-xl border border-[#E7E3F0] bg-[#FAF9FC] text-xs text-[#28243A]"
                >
                  <option value="Technical Skills">Technical Skills</option>
                  <option value="Problem Solving">Problem Solving</option>
                  <option value="Communication">Communication</option>
                  <option value="Professional Skills">Professional Skills</option>
                </select>
              </div>
              <div>
                <label htmlFor="new-skill-lvl" className="block text-xs font-semibold text-[#28243A] mb-1">
                  Level ({newSkillLevel}%)
                </label>
                <input
                  id="new-skill-lvl"
                  type="range"
                  min={20}
                  max={100}
                  value={newSkillLevel}
                  onChange={(e) => setNewSkillLevel(Number(e.target.value))}
                  className="w-full accent-[#B42375] mt-2"
                />
              </div>
            </div>
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#28243A] text-white text-xs font-semibold hover:bg-[#383250] cursor-pointer"
            >
              <UserPlus className="w-4 h-4 text-[#F98AC7]" />
              <span>Add Skill to Profile</span>
            </button>
          </form>
        </aside>

        {/* Editable Profile Form */}
        <section className="lg:col-span-8 bg-white border border-[#E7E3F0] rounded-2xl p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#E7E3F0]">
            <div>
              <h2 className="font-display text-xl font-bold text-[#28243A]">
                Edit Student Profile
              </h2>
              <p className="text-xs text-[#5E5873]">
                Changes sync immediately across your Dashboard, Analytics, and AI Assistant context
              </p>
            </div>
            {confirmReset ? (
              <button
                type="button"
                onClick={() => {
                  onResetDemoData();
                  setConfirmReset(false);
                }}
                className="px-3.5 py-2 rounded-xl bg-[#DC2626] text-white text-xs font-semibold cursor-pointer"
              >
                Confirm Reset to Default
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#E7E3F0] text-xs font-semibold text-[#5E5873] hover:text-[#28243A] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Demo Data</span>
              </button>
            )}
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="prof-name" className="block text-xs font-semibold text-[#28243A] mb-1.5">
                  Student Name
                </label>
                <input
                  id="prof-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E7E3F0] bg-[#FAF9FC] text-sm text-[#28243A] focus:outline-none focus:border-[#28243A] focus:bg-white"
                />
              </div>
              <div>
                <label htmlFor="prof-email" className="block text-xs font-semibold text-[#28243A] mb-1.5">
                  Email Address
                </label>
                <input
                  id="prof-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E7E3F0] bg-[#FAF9FC] text-sm text-[#28243A] focus:outline-none focus:border-[#28243A] focus:bg-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="prof-uni" className="block text-xs font-semibold text-[#28243A] mb-1.5">
                  University / Institution
                </label>
                <input
                  id="prof-uni"
                  type="text"
                  value={form.university}
                  onChange={(e) => setForm((f) => ({ ...f, university: e.target.value }))}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E7E3F0] bg-[#FAF9FC] text-sm text-[#28243A] focus:outline-none focus:border-[#28243A] focus:bg-white"
                />
              </div>
              <div>
                <label htmlFor="prof-course" className="block text-xs font-semibold text-[#28243A] mb-1.5">
                  Course / Programme
                </label>
                <input
                  id="prof-course"
                  type="text"
                  value={form.programme}
                  onChange={(e) => setForm((f) => ({ ...f, programme: e.target.value }))}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E7E3F0] bg-[#FAF9FC] text-sm text-[#28243A] focus:outline-none focus:border-[#28243A] focus:bg-white"
                />
              </div>
            </div>

            <div>
              <label htmlFor="prof-bio" className="block text-xs font-semibold text-[#28243A] mb-1.5">
                Academic Bio
              </label>
              <textarea
                id="prof-bio"
                rows={2}
                value={form.bio}
                onChange={(e) => setForm((f) => ({ ...f, bio: e.target.value }))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E7E3F0] bg-[#FAF9FC] text-sm text-[#28243A] focus:outline-none focus:border-[#28243A] focus:bg-white"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="prof-interests" className="block text-xs font-semibold text-[#28243A] mb-1.5">
                  Career Interests (comma separated)
                </label>
                <input
                  id="prof-interests"
                  type="text"
                  value={interestsText}
                  onChange={(e) => setInterestsText(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E7E3F0] bg-[#FAF9FC] text-sm text-[#28243A] focus:outline-none focus:border-[#28243A] focus:bg-white"
                />
              </div>
              <div>
                <label htmlFor="prof-prefs" className="block text-xs font-semibold text-[#28243A] mb-1.5">
                  Learning Preferences (comma separated)
                </label>
                <input
                  id="prof-prefs"
                  type="text"
                  value={preferencesText}
                  onChange={(e) => setPreferencesText(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E7E3F0] bg-[#FAF9FC] text-sm text-[#28243A] focus:outline-none focus:border-[#28243A] focus:bg-white"
                />
              </div>
            </div>

            <div>
              <label htmlFor="prof-goals" className="block text-xs font-semibold text-[#28243A] mb-1.5">
                Personal Goals (one per line)
              </label>
              <textarea
                id="prof-goals"
                rows={3}
                value={goalsText}
                onChange={(e) => setGoalsText(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E7E3F0] bg-[#FAF9FC] text-sm text-[#28243A] focus:outline-none focus:border-[#28243A] focus:bg-white"
              />
            </div>

            {error && (
              <p role="alert" className="text-xs font-medium text-[#DC2626] bg-[#FEF2F2] border border-[#FECACA] rounded-lg px-3 py-2">
                {error}
              </p>
            )}

            <div className="pt-2 flex justify-end">
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#F98AC7] text-[#28243A] text-sm font-bold hover:bg-[#f474bb] transition-colors cursor-pointer"
              >
                <Save className="w-4 h-4" />
                <span>Save Profile</span>
              </button>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
};
