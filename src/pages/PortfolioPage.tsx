import React, { useMemo, useState } from 'react';
import {
  ExternalLink,
  FolderKanban,
  GitBranch,
  Pencil,
  Plus,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { ASSETS } from '../data/seedData';
import { AppState, ProjectItem, ProjectStatus } from '../types';

interface PortfolioPageProps {
  state: AppState;
  onAddProject: (project: Omit<ProjectItem, 'id' | 'updatedAt'>) => void;
  onUpdateProject: (id: string, project: Omit<ProjectItem, 'id' | 'updatedAt'>) => void;
  onDeleteProject: (id: string) => void;
}

const STATUS_FILTERS: ('All' | ProjectStatus)[] = ['All', 'Completed', 'In Progress', 'Planned'];

interface ProjectFormState {
  title: string;
  description: string;
  techStackText: string;
  skillsText: string;
  status: ProjectStatus;
  evidenceSummary: string;
  liveUrl: string;
  repoUrl: string;
}

const EMPTY_FORM: ProjectFormState = {
  title: '',
  description: '',
  techStackText: '',
  skillsText: '',
  status: 'In Progress',
  evidenceSummary: '',
  liveUrl: '',
  repoUrl: '',
};

export const PortfolioPage: React.FC<PortfolioPageProps> = ({
  state,
  onAddProject,
  onUpdateProject,
  onDeleteProject,
}) => {
  const [statusFilter, setStatusFilter] = useState<'All' | ProjectStatus>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<ProjectFormState>(EMPTY_FORM);
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return state.projects.filter((p) => {
      const matchStatus = statusFilter === 'All' || p.status === statusFilter;
      const matchQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.techStack.some((t) => t.toLowerCase().includes(q)) ||
        p.skillsDemonstrated.some((s) => s.toLowerCase().includes(q));
      return matchStatus && matchQuery;
    });
  }, [state.projects, statusFilter, searchQuery]);

  const openAddModal = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setFormError(null);
    setModalOpen(true);
  };

  const openEditModal = (project: ProjectItem) => {
    setEditingId(project.id);
    setForm({
      title: project.title,
      description: project.description,
      techStackText: project.techStack.join(', '),
      skillsText: project.skillsDemonstrated.join(', '),
      status: project.status,
      evidenceSummary: project.evidenceSummary,
      liveUrl: project.liveUrl,
      repoUrl: project.repoUrl,
    });
    setFormError(null);
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.title.trim().length < 3) {
      setFormError('Project title must be at least 3 characters.');
      return;
    }
    if (form.description.trim().length < 10) {
      setFormError('Please provide a clear project description (at least 10 characters).');
      return;
    }

    const techStack = form.techStackText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const skillsDemonstrated = form.skillsText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const payload: Omit<ProjectItem, 'id' | 'updatedAt'> = {
      title: form.title.trim(),
      description: form.description.trim(),
      techStack: techStack.length > 0 ? techStack : ['TypeScript'],
      skillsDemonstrated:
        skillsDemonstrated.length > 0 ? skillsDemonstrated : ['Problem Solving'],
      status: form.status,
      evidenceSummary:
        form.evidenceSummary.trim() || 'Documented repository and architecture walkthrough.',
      liveUrl: form.liveUrl.trim(),
      repoUrl: form.repoUrl.trim(),
      thumbnailUrl: ASSETS.projectPortfolio,
    };

    if (editingId) {
      onUpdateProject(editingId, payload);
    } else {
      onAddProject(payload);
    }
    setModalOpen(false);
  };

  const completedCount = state.projects.filter((p) => p.status === 'Completed').length;
  const inProgressCount = state.projects.filter((p) => p.status === 'In Progress').length;
  const plannedCount = state.projects.filter((p) => p.status === 'Planned').length;

  return (
    <div className="space-y-6">
      {/* Portfolio Overview Header */}
      <section className="bg-white border border-[#E7E3F0] rounded-2xl p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="font-display text-xl font-bold text-[#28243A]">
              Projects & Portfolio Evidence
            </h2>
            <p className="mt-1 text-sm text-[#5E5873]">
              Turn coursework and capstone builds into verifiable placement-ready proof of work.
            </p>
          </div>
          <button
            type="button"
            onClick={openAddModal}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#F98AC7] text-[#28243A] text-sm font-bold hover:bg-[#f474bb] transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>Add Project</span>
          </button>
        </div>

        <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="rounded-xl bg-[#FAF9FC] border border-[#E7E3F0] p-4">
            <p className="text-xs text-[#5E5873]">Total Portfolio Builds</p>
            <p className="mt-1 font-display text-2xl font-bold text-[#28243A] tabular-nums">
              {state.projects.length}
            </p>
          </div>
          <div className="rounded-xl bg-[#FAF9FC] border border-[#E7E3F0] p-4">
            <p className="text-xs text-[#5E5873]">Completed</p>
            <p className="mt-1 font-display text-2xl font-bold text-[#28243A] tabular-nums">
              {completedCount}
            </p>
          </div>
          <div className="rounded-xl bg-[#FAF9FC] border border-[#E7E3F0] p-4">
            <p className="text-xs text-[#5E5873]">In Progress</p>
            <p className="mt-1 font-display text-2xl font-bold text-[#B42375] tabular-nums">
              {inProgressCount}
            </p>
          </div>
          <div className="rounded-xl bg-[#FAF9FC] border border-[#E7E3F0] p-4">
            <p className="text-xs text-[#5E5873]">Planned</p>
            <p className="mt-1 font-display text-2xl font-bold text-[#28243A] tabular-nums">
              {plannedCount}
            </p>
          </div>
        </div>

        <div className="mt-5 pt-5 border-t border-[#E7E3F0] flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#FAF9FC] border border-[#E7E3F0]">
            {STATUS_FILTERS.map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  statusFilter === st
                    ? 'bg-white text-[#28243A] shadow-sm'
                    : 'text-[#5E5873] hover:text-[#28243A]'
                }`}
              >
                {st}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 text-[#5E5873] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search title, tech, skills..."
              aria-label="Search portfolio projects"
              className="w-full pl-9 pr-4 py-2 rounded-xl border border-[#E7E3F0] bg-[#FAF9FC] text-sm text-[#28243A] focus:outline-none focus:border-[#28243A] focus:bg-white"
            />
          </div>
        </div>
      </section>

      {/* Project Cards Grid */}
      {filteredProjects.length === 0 ? (
        <div className="bg-white border border-[#E7E3F0] rounded-2xl p-10 text-center">
          <FolderKanban className="w-8 h-8 text-[#5E5873] mx-auto" />
          <h3 className="mt-3 font-display text-base font-bold text-[#28243A]">
            No projects match your current filter
          </h3>
          <p className="mt-1 text-sm text-[#5E5873]">
            Add a new project to showcase your engineering work or reset your filters.
          </p>
          <div className="mt-4 flex justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                setStatusFilter('All');
                setSearchQuery('');
              }}
              className="px-4 py-2 rounded-xl border border-[#E7E3F0] text-xs font-semibold text-[#28243A] cursor-pointer"
            >
              Reset Filters
            </button>
            <button
              type="button"
              onClick={openAddModal}
              className="px-4 py-2 rounded-xl bg-[#28243A] text-white text-xs font-semibold cursor-pointer"
            >
              Add Project
            </button>
          </div>
        </div>
      ) : (
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="bg-white border border-[#E7E3F0] rounded-2xl overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="h-44 w-full bg-[#EEE9FF] overflow-hidden border-b border-[#E7E3F0]">
                  <img
                    src={project.thumbnailUrl || ASSETS.projectPortfolio}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between gap-2 text-xs text-[#5E5873]">
                    <span
                      className={`font-semibold ${
                        project.status === 'Completed'
                          ? 'text-[#16A34A]'
                          : project.status === 'In Progress'
                            ? 'text-[#B42375]'
                            : 'text-[#5E5873]'
                      }`}
                    >
                      {project.status}
                    </span>
                    <span>Updated {project.updatedAt}</span>
                  </div>

                  <h3 className="mt-1.5 font-display text-lg font-bold text-[#28243A]">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#5E5873] leading-relaxed">
                    {project.description}
                  </p>

                  <div className="mt-4 space-y-1.5 text-xs text-[#5E5873]">
                    <p>
                      <strong className="text-[#28243A]">Tech Stack:</strong>{' '}
                      {project.techStack.join(' · ')}
                    </p>
                    <p>
                      <strong className="text-[#28243A]">Skills Demonstrated:</strong>{' '}
                      {project.skillsDemonstrated.join(' · ')}
                    </p>
                    <p>
                      <strong className="text-[#28243A]">Project Evidence:</strong>{' '}
                      {project.evidenceSummary}
                    </p>
                  </div>
                </div>
              </div>

              <div className="px-6 py-4 border-t border-[#E7E3F0] bg-[#FAF9FC] flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-4 text-xs font-semibold">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#28243A] hover:text-[#B42375]"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Live Demo</span>
                    </a>
                  )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#5E5873] hover:text-[#28243A]"
                    >
                      <GitBranch className="w-3.5 h-3.5" />
                      <span>Repository</span>
                    </a>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => openEditModal(project)}
                    aria-label={`Edit ${project.title}`}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white border border-[#E7E3F0] text-xs font-semibold text-[#28243A] hover:bg-[#EEE9FF]/60 cursor-pointer"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                    <span>Edit</span>
                  </button>
                  {confirmDeleteId === project.id ? (
                    <button
                      type="button"
                      onClick={() => {
                        onDeleteProject(project.id);
                        setConfirmDeleteId(null);
                      }}
                      className="px-3 py-1.5 rounded-lg bg-[#DC2626] text-white text-xs font-semibold cursor-pointer"
                    >
                      Confirm Delete
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(project.id)}
                      aria-label={`Delete ${project.title}`}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white border border-[#E7E3F0] text-xs font-semibold text-[#DC2626] hover:bg-[#FEF2F2] cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Delete</span>
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </section>
      )}

      {/* Add / Edit Project Modal */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#28243A]/45 backdrop-blur-xs"
        >
          <div className="bg-white border border-[#E7E3F0] rounded-2xl max-w-xl w-full max-h-[90vh] flex flex-col overflow-hidden shadow-2xl">
            <div className="px-6 py-4 border-b border-[#E7E3F0] flex items-center justify-between">
              <h3 id="project-modal-title" className="font-display text-lg font-bold text-[#28243A]">
                {editingId ? 'Edit Portfolio Project' : 'Add New Portfolio Project'}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close modal"
                className="p-2 rounded-lg text-[#5E5873] hover:bg-[#FAF9FC] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 overflow-y-auto space-y-4">
              <div>
                <label htmlFor="prj-title" className="block text-xs font-semibold text-[#28243A] mb-1">
                  Project Title
                </label>
                <input
                  id="prj-title"
                  type="text"
                  value={form.title}
                  onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                  placeholder="e.g., Campus Placement RAG Assistant"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E7E3F0] bg-[#FAF9FC] text-sm text-[#28243A] focus:outline-none focus:border-[#28243A] focus:bg-white"
                />
              </div>

              <div>
                <label htmlFor="prj-desc" className="block text-xs font-semibold text-[#28243A] mb-1">
                  Description
                </label>
                <textarea
                  id="prj-desc"
                  rows={3}
                  value={form.description}
                  onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                  placeholder="Describe the problem solved, architecture, and impact..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E7E3F0] bg-[#FAF9FC] text-sm text-[#28243A] focus:outline-none focus:border-[#28243A] focus:bg-white"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="prj-tech" className="block text-xs font-semibold text-[#28243A] mb-1">
                    Technology Tags (comma separated)
                  </label>
                  <input
                    id="prj-tech"
                    type="text"
                    value={form.techStackText}
                    onChange={(e) => setForm((f) => ({ ...f, techStackText: e.target.value }))}
                    placeholder="React, TypeScript, Gemini API"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E7E3F0] bg-[#FAF9FC] text-sm text-[#28243A] focus:outline-none focus:border-[#28243A] focus:bg-white"
                  />
                </div>
                <div>
                  <label htmlFor="prj-status" className="block text-xs font-semibold text-[#28243A] mb-1">
                    Completion Status
                  </label>
                  <select
                    id="prj-status"
                    value={form.status}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, status: e.target.value as ProjectStatus }))
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E7E3F0] bg-[#FAF9FC] text-sm text-[#28243A] focus:outline-none focus:border-[#28243A] focus:bg-white"
                  >
                    <option value="Planned">Planned</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="prj-skills" className="block text-xs font-semibold text-[#28243A] mb-1">
                  Skills Demonstrated (comma separated)
                </label>
                <input
                  id="prj-skills"
                  type="text"
                  value={form.skillsText}
                  onChange={(e) => setForm((f) => ({ ...f, skillsText: e.target.value }))}
                  placeholder="System Design & APIs, Python & PyTorch"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E7E3F0] bg-[#FAF9FC] text-sm text-[#28243A] focus:outline-none focus:border-[#28243A] focus:bg-white"
                />
              </div>

              <div>
                <label htmlFor="prj-evidence" className="block text-xs font-semibold text-[#28243A] mb-1">
                  Project Evidence / Evaluation Notes
                </label>
                <input
                  id="prj-evidence"
                  type="text"
                  value={form.evidenceSummary}
                  onChange={(e) => setForm((f) => ({ ...f, evidenceSummary: e.target.value }))}
                  placeholder="e.g., Faculty demo feedback, benchmark score, or test coverage"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E7E3F0] bg-[#FAF9FC] text-sm text-[#28243A] focus:outline-none focus:border-[#28243A] focus:bg-white"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="prj-live" className="block text-xs font-semibold text-[#28243A] mb-1">
                    Live Project URL
                  </label>
                  <input
                    id="prj-live"
                    type="url"
                    value={form.liveUrl}
                    onChange={(e) => setForm((f) => ({ ...f, liveUrl: e.target.value }))}
                    placeholder="https://..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E7E3F0] bg-[#FAF9FC] text-sm text-[#28243A] focus:outline-none focus:border-[#28243A] focus:bg-white"
                  />
                </div>
                <div>
                  <label htmlFor="prj-repo" className="block text-xs font-semibold text-[#28243A] mb-1">
                    GitHub Repository URL
                  </label>
                  <input
                    id="prj-repo"
                    type="url"
                    value={form.repoUrl}
                    onChange={(e) => setForm((f) => ({ ...f, repoUrl: e.target.value }))}
                    placeholder="https://github.com/..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E7E3F0] bg-[#FAF9FC] text-sm text-[#28243A] focus:outline-none focus:border-[#28243A] focus:bg-white"
                  />
                </div>
              </div>

              {formError && (
                <p role="alert" className="text-xs font-medium text-[#DC2626] bg-[#FEF2F2] border border-[#FECACA] rounded-lg px-3 py-2">
                  {formError}
                </p>
              )}

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-[#E7E3F0] text-sm font-semibold text-[#5E5873] hover:text-[#28243A] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#28243A] text-white text-sm font-semibold hover:bg-[#383250] cursor-pointer"
                >
                  {editingId ? 'Save Changes' : 'Create Project'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
