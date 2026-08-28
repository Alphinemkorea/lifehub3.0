import React, { useState } from 'react';
import {
  Briefcase,
  Plus,
  Trash2,
  ExternalLink,
  Github,
  Globe,
  Building,
  Calendar,
  DollarSign,
  Send,
  Clock,
  CheckCircle2,
  XCircle,
  FolderGit2,
  Layers
} from 'lucide-react';

export const CareerModule = ({
  jobApplications = [],
  portfolioProjects = [],
  currencySymbol = 'KSh',
  onAddJobApplication,
  onUpdateJobStatus,
  onDeleteJobApplication,
  onAddPortfolioProject,
  onDeletePortfolioProject,
}) => {
  const [activeTab, setActiveTab] = useState('applications');
  const [showAddJobModal, setShowAddJobModal] = useState(false);
  const [showAddProjectModal, setShowAddProjectModal] = useState(false);

  // Job Form state
  const [company, setCompany] = useState('');
  const [role, setRole] = useState('');
  const [location, setLocation] = useState('');
  const [salaryRange, setSalaryRange] = useState('');
  const [jobUrl, setJobUrl] = useState('');
  const [jobNotes, setJobNotes] = useState('');
  const [jobStatus, setJobStatus] = useState('applied');

  // Project Form state
  const [projTitle, setProjTitle] = useState('');
  const [projDesc, setProjDesc] = useState('');
  const [projTech, setProjTech] = useState('');
  const [projGithub, setProjGithub] = useState('');
  const [projLive, setProjLive] = useState('');
  const [projFeatured, setProjFeatured] = useState(false);

  const safeJobs = jobApplications || [];
  const safeProjects = portfolioProjects || [];

  const handleCreateJob = (e) => {
    e.preventDefault();
    if (!company.trim() || !role.trim()) return;

    onAddJobApplication({
      company: company.trim(),
      role: role.trim(),
      status: jobStatus,
      appliedDate: new Date().toISOString().split('T')[0],
      location: location.trim() || 'Remote',
      salaryRange: salaryRange.trim() || undefined,
      url: jobUrl.trim() || undefined,
      notes: jobNotes.trim() || undefined,
    });

    setCompany('');
    setRole('');
    setLocation('');
    setSalaryRange('');
    setJobUrl('');
    setJobNotes('');
    setJobStatus('applied');
    setShowAddJobModal(false);
  };

  const handleCreateProject = (e) => {
    e.preventDefault();
    if (!projTitle.trim()) return;

    onAddPortfolioProject({
      title: projTitle.trim(),
      description: projDesc.trim(),
      technologies: projTech
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      githubUrl: projGithub.trim() || undefined,
      liveUrl: projLive.trim() || undefined,
      isFeatured: projFeatured,
    });

    setProjTitle('');
    setProjDesc('');
    setProjTech('');
    setProjGithub('');
    setProjLive('');
    setProjFeatured(false);
    setShowAddProjectModal(false);
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'wishlist':
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">Wishlist</span>;
      case 'applied':
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-blue-100 dark:bg-blue-950/60 text-blue-800 dark:text-blue-300">Applied</span>;
      case 'interviewing':
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300">Interviewing</span>;
      case 'offered':
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300">Offered</span>;
      case 'rejected':
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-rose-100 dark:bg-rose-950/60 text-rose-800 dark:text-rose-300">Rejected</span>;
      default:
        return null;
    }
  };

  const counts = {
    wishlist: safeJobs.filter((j) => j.status === 'wishlist').length,
    applied: safeJobs.filter((j) => j.status === 'applied').length,
    interviewing: safeJobs.filter((j) => j.status === 'interviewing').length,
    offered: safeJobs.filter((j) => j.status === 'offered').length,
    rejected: safeJobs.filter((j) => j.status === 'rejected').length,
  };

  return (
    <div className="space-y-5 pb-10 max-w-5xl mx-auto">
      {/* 1. Header */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-4 sm:p-5 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold">
            <Briefcase className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">Career & Portfolio</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">Track job opportunities, pipeline status, and showcase projects.</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {activeTab === 'applications' ? (
            <button
              onClick={() => setShowAddJobModal(true)}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs transition-colors shadow-2xs"
            >
              <Plus className="w-4 h-4" />
              <span>Add Application</span>
            </button>
          ) : (
            <button
              onClick={() => setShowAddProjectModal(true)}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs transition-colors shadow-2xs"
            >
              <Plus className="w-4 h-4" />
              <span>Add Project</span>
            </button>
          )}
        </div>
      </div>

      {/* 2. Tabs */}
      <div className="flex items-center p-1 bg-slate-100 dark:bg-slate-800/80 rounded-xl border border-slate-200/80 dark:border-slate-700/60 text-xs font-semibold max-w-md">
        <button
          onClick={() => setActiveTab('applications')}
          className={`flex-1 py-1.5 text-center rounded-lg transition-all ${
            activeTab === 'applications'
              ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white font-bold shadow-2xs'
              : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          Applications ({safeJobs.length})
        </button>
        <button
          onClick={() => setActiveTab('portfolio')}
          className={`flex-1 py-1.5 text-center rounded-lg transition-all ${
            activeTab === 'portfolio'
              ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white font-bold shadow-2xs'
              : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          Portfolio ({safeProjects.length})
        </button>
      </div>

      {/* 3. APPLICATIONS TAB */}
      {activeTab === 'applications' && (
        <div className="space-y-4">
          {/* Status summary pills */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
            <div className="p-3 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 text-center shadow-2xs">
              <span className="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500">Wishlist</span>
              <div className="text-lg font-bold text-slate-700 dark:text-slate-300">{counts.wishlist}</div>
            </div>
            <div className="p-3 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 text-center shadow-2xs">
              <span className="text-[10px] uppercase font-bold text-blue-600 dark:text-blue-400">Applied</span>
              <div className="text-lg font-bold text-blue-600 dark:text-blue-400">{counts.applied}</div>
            </div>
            <div className="p-3 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 text-center shadow-2xs">
              <span className="text-[10px] uppercase font-bold text-amber-600 dark:text-amber-400">Interviewing</span>
              <div className="text-lg font-bold text-amber-600 dark:text-amber-400">{counts.interviewing}</div>
            </div>
            <div className="p-3 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 text-center shadow-2xs">
              <span className="text-[10px] uppercase font-bold text-emerald-600 dark:text-emerald-400">Offered</span>
              <div className="text-lg font-bold text-emerald-600 dark:text-emerald-400">{counts.offered}</div>
            </div>
            <div className="p-3 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 text-center shadow-2xs col-span-2 sm:col-span-1">
              <span className="text-[10px] uppercase font-bold text-rose-600 dark:text-rose-400">Rejected</span>
              <div className="text-lg font-bold text-rose-600 dark:text-rose-400">{counts.rejected}</div>
            </div>
          </div>

          {/* Jobs List */}
          {safeJobs.length === 0 ? (
            <div className="p-8 text-center bg-white dark:bg-slate-900 border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl space-y-1 text-xs text-slate-400 dark:text-slate-500">
              No job applications logged yet. Click "+ Add Application" to track your pipeline.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {safeJobs.map((job) => (
                <div
                  key={job.id}
                  className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-4 sm:p-5 shadow-2xs space-y-3 transition-colors"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        {getStatusBadge(job.status)}
                        <span className="text-[11px] text-slate-400 dark:text-slate-500 flex items-center gap-1">
                          <Calendar className="w-3 h-3" /> {job.appliedDate}
                        </span>
                      </div>
                      <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 mt-1">{job.role}</h3>
                      <div className="flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-400 mt-0.5">
                        <Building className="w-3.5 h-3.5 text-slate-400" />
                        <span>{job.company}</span>
                        <span>•</span>
                        <span>{job.location}</span>
                      </div>
                    </div>

                    <button
                      onClick={() => onDeleteJobApplication(job.id)}
                      className="text-slate-300 dark:text-slate-600 hover:text-rose-600 dark:hover:text-rose-400 p-1 transition-colors"
                      title="Delete application"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {job.salaryRange && (
                    <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-1 rounded-lg w-fit">
                      Target Salary: {job.salaryRange}
                    </div>
                  )}

                  {job.notes && (
                    <p className="text-xs text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-800/60 p-2.5 rounded-xl border border-slate-100 dark:border-slate-700/60 italic">
                      "{job.notes}"
                    </p>
                  )}

                  {/* Stage changer */}
                  <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
                    <span className="text-slate-500 dark:text-slate-400 font-medium">Stage:</span>
                    <select
                      value={job.status}
                      onChange={(e) => onUpdateJobStatus(job.id, e.target.value)}
                      className="px-2.5 py-1 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-semibold text-slate-900 dark:text-slate-100 focus:outline-hidden"
                    >
                      <option value="wishlist">Wishlist</option>
                      <option value="applied">Applied</option>
                      <option value="interviewing">Interviewing</option>
                      <option value="offered">Offered</option>
                      <option value="rejected">Rejected</option>
                    </select>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 4. PORTFOLIO TAB */}
      {activeTab === 'portfolio' && (
        <div className="space-y-4">
          {safeProjects.length === 0 ? (
            <div className="p-8 text-center bg-white dark:bg-slate-900 border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl space-y-1 text-xs text-slate-400 dark:text-slate-500">
              No portfolio projects logged yet. Click "+ Add Project" to showcase your software builds.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {safeProjects.map((proj) => (
                <div
                  key={proj.id}
                  className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-4 sm:p-5 shadow-2xs transition-colors flex flex-col justify-between space-y-3"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm">{proj.title}</h3>
                      <button
                        onClick={() => onDeletePortfolioProject(proj.id)}
                        className="text-slate-300 dark:text-slate-600 hover:text-rose-600 dark:hover:text-rose-400 p-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{proj.description}</p>

                    {/* Tech tags */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {(proj.technologies || []).map((t, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-md text-[10px] font-semibold"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-3 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs font-semibold">
                    {proj.githubUrl && (
                      <a
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white flex items-center gap-1"
                      >
                        <Github className="w-3.5 h-3.5" /> GitHub
                      </a>
                    )}
                    {proj.liveUrl && (
                      <a
                        href={proj.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
                      >
                        <Globe className="w-3.5 h-3.5" /> Live Demo
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Add Job Modal */}
      {showAddJobModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-md w-full p-5 sm:p-6 shadow-xl border border-slate-200 dark:border-slate-800 space-y-4 text-xs">
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">Add Job Application</h3>
            <form onSubmit={handleCreateJob} className="space-y-3">
              <div>
                <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">Company</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Google, Safaricom, Microsoft"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                />
              </div>

              <div>
                <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">Role Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Software Engineer, Backend Engineer"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">Location</label>
                  <input
                    type="text"
                    placeholder="e.g. Remote / Nairobi"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">Target Salary</label>
                  <input
                    type="text"
                    placeholder="e.g. $120,000"
                    value={salaryRange}
                    onChange={(e) => setSalaryRange(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">Status</label>
                <select
                  value={jobStatus}
                  onChange={(e) => setJobStatus(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                >
                  <option value="wishlist">Wishlist</option>
                  <option value="applied">Applied</option>
                  <option value="interviewing">Interviewing</option>
                  <option value="offered">Offered</option>
                  <option value="rejected">Rejected</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">Notes</label>
                <textarea
                  rows={2}
                  placeholder="Referral contact, tech stack notes..."
                  value={jobNotes}
                  onChange={(e) => setJobNotes(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddJobModal(false)}
                  className="px-3.5 py-2 rounded-xl text-slate-600 dark:text-slate-400 font-semibold hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-indigo-600 text-white font-semibold hover:bg-slate-800 dark:hover:bg-indigo-500"
                >
                  Save Application
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Project Modal */}
      {showAddProjectModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-md w-full p-5 sm:p-6 shadow-xl border border-slate-200 dark:border-slate-800 space-y-4 text-xs">
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">Add Portfolio Project</h3>
            <form onSubmit={handleCreateProject} className="space-y-3">
              <div>
                <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">Project Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Real-Time Distributed Chat"
                  value={projTitle}
                  onChange={(e) => setProjTitle(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                />
              </div>

              <div>
                <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">Technologies (comma separated)</label>
                <input
                  type="text"
                  placeholder="React, TypeScript, WebSocket, Docker"
                  value={projTech}
                  onChange={(e) => setProjTech(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">GitHub URL</label>
                  <input
                    type="url"
                    placeholder="https://github.com/..."
                    value={projGithub}
                    onChange={(e) => setProjGithub(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">Live URL</label>
                  <input
                    type="url"
                    placeholder="https://..."
                    value={projLive}
                    onChange={(e) => setProjLive(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">Description</label>
                <textarea
                  rows={2}
                  placeholder="Key problems solved, architecture, and impact..."
                  value={projDesc}
                  onChange={(e) => setProjDesc(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddProjectModal(false)}
                  className="px-3.5 py-2 rounded-xl text-slate-600 dark:text-slate-400 font-semibold hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-indigo-600 text-white font-semibold hover:bg-slate-800 dark:hover:bg-indigo-500"
                >
                  Save Project
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
