"use client";

import { useState, useEffect, FormEvent } from "react";
import Image from "next/image";

const ADMIN_SECRET = "urbangaon_admin_2024";

interface Job {
  _id: string;
  title: string;
  department: string;
  location: string;
  count: number;
  description: string;
  isActive: boolean;
  createdAt: string;
}

interface ApplicationItem {
  _id: string;
  name: string;
  email: string;
  phone: string;
  position: string;
  location: string;
  message?: string;
  resumeUrl: string;
  resumeOriginalName: string;
  resumeMimeType: string;
  resumeSize: number;
  status: "Pending" | "Reviewed" | "Shortlisted" | "Rejected";
  createdAt: string;
}

const EMPTY_JOB_FORM = {
  title: "",
  department: "Real Estate",
  location: "Jaipur",
  count: 1,
  description: "",
};

export default function AdminPage() {
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");

  const [activeTab, setActiveTab] = useState<"applications" | "jobs">("applications");

  // Jobs State
  const [jobs, setJobs] = useState<Job[]>([]);
  const [jobForm, setJobForm] = useState(EMPTY_JOB_FORM);
  const [editJobId, setEditJobId] = useState<string | null>(null);
  const [loadingJobs, setLoadingJobs] = useState(false);
  const [savingJob, setSavingJob] = useState(false);

  // Applications State
  const [applications, setApplications] = useState<ApplicationItem[]>([]);
  const [loadingApps, setLoadingApps] = useState(false);
  const [appSearch, setAppSearch] = useState("");
  const [appFilterStatus, setAppFilterStatus] = useState("all");
  const [appFilterPosition, setAppFilterPosition] = useState("all");

  // Notifications
  const [toast, setToast] = useState<{ msg: string; type: "success" | "error" } | null>(null);

  const showToast = (msg: string, type: "success" | "error" = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3500);
  };

  /* ── Auth ── */
  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_SECRET) {
      setAuthenticated(true);
      setAuthError("");
    } else {
      setAuthError("Incorrect password. Please try again.");
    }
  };

  /* ── Fetch Data ── */
  const fetchJobs = async () => {
    setLoadingJobs(true);
    try {
      const res = await fetch("/api/jobs");
      const data = await res.json();
      if (data.success) setJobs(data.jobs);
    } catch {
      showToast("Failed to load jobs", "error");
    } finally {
      setLoadingJobs(false);
    }
  };

  const fetchApplications = async () => {
    setLoadingApps(true);
    try {
      const res = await fetch("/api/applications", {
        headers: { "x-admin-secret": ADMIN_SECRET },
      });
      const data = await res.json();
      if (data.success) {
        setApplications(data.applications);
      } else {
        showToast(data.message || "Failed to load applications", "error");
      }
    } catch {
      showToast("Failed to load applications", "error");
    } finally {
      setLoadingApps(false);
    }
  };

  useEffect(() => {
    if (authenticated) {
      fetchJobs();
      fetchApplications();
    }
  }, [authenticated]);

  /* ── Job Actions ── */
  const handleJobSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!jobForm.title.trim()) return showToast("Job title is required", "error");

    setSavingJob(true);
    try {
      const url = editJobId ? `/api/jobs/${editJobId}` : "/api/jobs";
      const method = editJobId ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          "x-admin-secret": ADMIN_SECRET,
        },
        body: JSON.stringify(jobForm),
      });
      const data = await res.json();
      if (data.success) {
        showToast(editJobId ? "Job updated successfully!" : "Job added successfully!");
        setJobForm(EMPTY_JOB_FORM);
        setEditJobId(null);
        fetchJobs();
      } else {
        showToast(data.message || "Something went wrong", "error");
      }
    } catch {
      showToast("Network error", "error");
    } finally {
      setSavingJob(false);
    }
  };

  const handleEditJob = (job: Job) => {
    setEditJobId(job._id);
    setJobForm({
      title: job.title,
      department: job.department,
      location: job.location,
      count: job.count,
      description: job.description,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleToggleJob = async (job: Job) => {
    try {
      const res = await fetch(`/api/jobs/${job._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json", "x-admin-secret": ADMIN_SECRET },
        body: JSON.stringify({ isActive: !job.isActive }),
      });
      const data = await res.json();
      if (data.success) {
        showToast(`Job ${job.isActive ? "deactivated" : "activated"}!`);
        fetchJobs();
      }
    } catch {
      showToast("Failed to toggle job", "error");
    }
  };

  const handleDeleteJob = async (id: string, title: string) => {
    if (!confirm(`Are you sure you want to delete "${title}"?`)) return;
    try {
      const res = await fetch(`/api/jobs/${id}`, {
        method: "DELETE",
        headers: { "x-admin-secret": ADMIN_SECRET },
      });
      const data = await res.json();
      if (data.success) {
        showToast("Job position deleted!");
        fetchJobs();
      }
    } catch {
      showToast("Failed to delete job", "error");
    }
  };

  /* ── Application Actions ── */
  const handleStatusChange = async (id: string, newStatus: string) => {
    try {
      const res = await fetch(`/api/applications/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "x-admin-secret": ADMIN_SECRET,
        },
        body: JSON.stringify({ status: newStatus }),
      });
      const data = await res.json();
      if (data.success) {
        showToast(`Status updated to "${newStatus}"`);
        setApplications((prev) =>
          prev.map((app) => (app._id === id ? { ...app, status: newStatus as ApplicationItem["status"] } : app))
        );
      } else {
        showToast(data.message || "Failed to update status", "error");
      }
    } catch {
      showToast("Network error", "error");
    }
  };

  const handleDeleteApplication = async (id: string, candidateName: string) => {
    if (!confirm(`Are you sure you want to delete the application for "${candidateName}"?`)) return;
    try {
      const res = await fetch(`/api/applications/${id}`, {
        method: "DELETE",
        headers: { "x-admin-secret": ADMIN_SECRET },
      });
      const data = await res.json();
      if (data.success) {
        showToast("Application deleted!");
        setApplications((prev) => prev.filter((app) => app._id !== id));
      } else {
        showToast(data.message || "Failed to delete", "error");
      }
    } catch {
      showToast("Network error", "error");
    }
  };

  const formatFileSize = (bytes: number) => {
    if (!bytes || bytes === 0) return "0 KB";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + " " + sizes[i];
  };

  // Filtered Applications
  const filteredApplications = applications.filter((app) => {
    const matchesSearch =
      app.name.toLowerCase().includes(appSearch.toLowerCase()) ||
      app.email.toLowerCase().includes(appSearch.toLowerCase()) ||
      app.phone.includes(appSearch) ||
      app.position.toLowerCase().includes(appSearch.toLowerCase());

    const matchesStatus = appFilterStatus === "all" || app.status.toLowerCase() === appFilterStatus.toLowerCase();
    const matchesPosition = appFilterPosition === "all" || app.position === appFilterPosition;

    return matchesSearch && matchesStatus && matchesPosition;
  });

  // Unique positions for filter
  const uniquePositions = Array.from(new Set(applications.map((a) => a.position)));

  // Stats Counters
  const totalApps = applications.length;
  const pendingApps = applications.filter((a) => a.status === "Pending").length;
  const shortlistedApps = applications.filter((a) => a.status === "Shortlisted").length;
  const activeJobsCount = jobs.filter((j) => j.isActive).length;

  /* ── Login View ── */
  if (!authenticated) {
    return (
      <div className="admin-login-wrap">
        <div className="admin-login-card">
          <div className="admin-logo-row" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "20px" }}>
            <Image
              src="/urbangaon-exact-logo.png"
              alt="UrbanGaon Logo"
              width={180}
              height={45}
              style={{ width: "auto", height: "40px", objectFit: "contain" }}
            />
            <span className="admin-badge admin-badge--active">
              Portal
            </span>
          </div>
          <h1 className="admin-login-title">Careers & Recruiter Portal</h1>
          <p className="admin-login-sub">Enter your admin password to view job openings & candidate applications</p>

          <form onSubmit={handleLogin} className="admin-login-form">
            <div className="admin-field">
              <label htmlFor="admin-password" className="admin-label">
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                className={`admin-input ${authError ? "input-error" : ""}`}
                placeholder="••••••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoFocus
              />
              {authError && <p className="admin-error-msg">{authError}</p>}
            </div>
            <button type="submit" className="admin-login-btn">
              Sign In to Portal →
            </button>
          </form>
        </div>
      </div>
    );
  }

  /* ── Main Dashboard View ── */
  return (
    <div className="admin-page">
      {/* Toast */}
      {toast && (
        <div className={`admin-toast admin-toast--${toast.type}`}>
          {toast.type === "success" ? "✓" : "✕"} {toast.msg}
        </div>
      )}

      {/* Header */}
      <header className="admin-header">
        <div className="admin-header-inner">
          <div className="admin-logo" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <Image
              src="/urbangaon-exact-logo.png"
              alt="UrbanGaon Logo"
              width={160}
              height={40}
              style={{ width: "auto", height: "36px", objectFit: "contain" }}
            />
            <span className="admin-badge admin-badge--active">
              Admin
            </span>
          </div>

          <div className="admin-header-right">
            <a href="/" className="admin-view-site" target="_blank" rel="noopener noreferrer">
              ↗ View Live Careers Page
            </a>
            <button
              className="admin-logout-btn"
              onClick={() => {
                setAuthenticated(false);
                setPassword("");
              }}
            >
              Sign Out
            </button>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="admin-tabs-bar">
        <div className="admin-tabs-inner">
          <button
            className={`admin-tab-btn ${activeTab === "applications" ? "admin-tab-btn--active" : ""}`}
            onClick={() => setActiveTab("applications")}
          >
            📥 Candidate Applications
            <span className="tab-badge">{totalApps}</span>
            {pendingApps > 0 && <span className="tab-badge-new">{pendingApps} New</span>}
          </button>
          <button
            className={`admin-tab-btn ${activeTab === "jobs" ? "admin-tab-btn--active" : ""}`}
            onClick={() => setActiveTab("jobs")}
          >
            💼 Manage Job Openings
            <span className="tab-badge">{jobs.length}</span>
          </button>
        </div>
      </div>

      <div className="admin-body">
        {/* ── STATS CARDS ── */}
        <div className="admin-stats-grid">
          <div className="admin-stat-card">
            <div className="stat-icon-wrap stat-icon-blue">📥</div>
            <div>
              <div className="stat-number">{totalApps}</div>
              <div className="stat-label">Total Applications</div>
            </div>
          </div>

          <div className="admin-stat-card">
            <div className="stat-icon-wrap stat-icon-orange">⏳</div>
            <div>
              <div className="stat-number">{pendingApps}</div>
              <div className="stat-label">Pending Review</div>
            </div>
          </div>

          <div className="admin-stat-card">
            <div className="stat-icon-wrap stat-icon-green">🌟</div>
            <div>
              <div className="stat-number">{shortlistedApps}</div>
              <div className="stat-label">Shortlisted Candidates</div>
            </div>
          </div>

          <div className="admin-stat-card">
            <div className="stat-icon-wrap stat-icon-purple">💼</div>
            <div>
              <div className="stat-number">{activeJobsCount}</div>
              <div className="stat-label">Active Job Openings</div>
            </div>
          </div>
        </div>

        {/* ══════════════════════════════════════════
            TAB 1: CANDIDATE APPLICATIONS
            ══════════════════════════════════════════ */}
        {activeTab === "applications" && (
          <section className="admin-card">
            <div className="admin-card-header-row">
              <div>
                <h2 className="admin-card-title" style={{ margin: 0 }}>
                  📥 Candidate Applications & Resumes
                </h2>
                <p className="admin-card-subtitle">
                  Review applicant submissions, download their resume PDFs, and manage recruitment pipeline status.
                </p>
              </div>
              <button className="admin-refresh-btn" onClick={fetchApplications} title="Refresh Applications">
                🔄 Refresh
              </button>
            </div>

            {/* Filter & Search Bar */}
            <div className="admin-filter-bar">
              <div className="search-input-wrap">
                <span className="search-icon">🔍</span>
                <input
                  type="text"
                  className="admin-search-input"
                  placeholder="Search by name, email, phone, or position..."
                  value={appSearch}
                  onChange={(e) => setAppSearch(e.target.value)}
                />
                {appSearch && (
                  <button className="clear-search-btn" onClick={() => setAppSearch("")}>
                    ✕
                  </button>
                )}
              </div>

              <div className="filter-selects-wrap">
                <select
                  className="admin-filter-select"
                  value={appFilterPosition}
                  onChange={(e) => setAppFilterPosition(e.target.value)}
                >
                  <option value="all">All Positions ({applications.length})</option>
                  {uniquePositions.map((pos) => (
                    <option key={pos} value={pos}>
                      {pos}
                    </option>
                  ))}
                </select>

                <select
                  className="admin-filter-select"
                  value={appFilterStatus}
                  onChange={(e) => setAppFilterStatus(e.target.value)}
                >
                  <option value="all">All Statuses</option>
                  <option value="Pending">🟡 Pending</option>
                  <option value="Reviewed">🔵 Reviewed</option>
                  <option value="Shortlisted">🟢 Shortlisted</option>
                  <option value="Rejected">🔴 Rejected</option>
                </select>
              </div>
            </div>

            {/* Applications Table */}
            {loadingApps ? (
              <div className="admin-loading">Loading candidate applications...</div>
            ) : filteredApplications.length === 0 ? (
              <div className="admin-empty">
                {applications.length === 0
                  ? "No job applications received yet. As candidates apply on the careers page, their details and resumes will appear here."
                  : "No applications matched your search filters."}
              </div>
            ) : (
              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Candidate</th>
                      <th>Applied Position</th>
                      <th>Contact Details</th>
                      <th>Applied Date</th>
                      <th>Status</th>
                      <th>Resume / CV</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredApplications.map((app) => (
                      <tr key={app._id}>
                        {/* Candidate Name */}
                        <td>
                          <div className="candidate-cell">
                            <div className="candidate-avatar">
                              {app.name
                                .split(" ")
                                .map((n) => n[0])
                                .join("")
                                .toUpperCase()
                                .slice(0, 2)}
                            </div>
                            <div>
                              <div className="candidate-name">{app.name}</div>
                              <div className="candidate-location">📍 {app.location}</div>
                            </div>
                          </div>
                        </td>

                        {/* Position */}
                        <td>
                          <span className="position-badge">{app.position}</span>
                        </td>

                        {/* Contact info */}
                        <td>
                          <div className="contact-links">
                            <a href={`mailto:${app.email}`} className="contact-link" title="Send Email">
                              ✉️ {app.email}
                            </a>
                            <a href={`tel:${app.phone}`} className="contact-link" title="Call candidate">
                              📞 {app.phone}
                            </a>
                          </div>
                        </td>

                        {/* Applied Date */}
                        <td>
                          <div className="date-cell">
                            <div className="date-main">
                              {new Date(app.createdAt).toLocaleDateString("en-IN", {
                                day: "numeric",
                                month: "short",
                                year: "numeric",
                              })}
                            </div>
                            <div className="date-time">
                              {new Date(app.createdAt).toLocaleTimeString("en-IN", {
                                hour: "2-digit",
                                minute: "2-digit",
                              })}
                            </div>
                          </div>
                        </td>

                        {/* Status dropdown */}
                        <td>
                          <select
                            className={`status-select status-select--${app.status.toLowerCase()}`}
                            value={app.status}
                            onChange={(e) => handleStatusChange(app._id, e.target.value)}
                          >
                            <option value="Pending">🟡 Pending</option>
                            <option value="Reviewed">🔵 Reviewed</option>
                            <option value="Shortlisted">🟢 Shortlisted</option>
                            <option value="Rejected">🔴 Rejected</option>
                          </select>
                        </td>

                        {/* Resume Actions (Download + Preview) */}
                        <td>
                          <div className="resume-cell">
                            <a
                              href={`/api/applications/${app._id}/download?secret=${ADMIN_SECRET}`}
                              className="resume-download-btn"
                              title={`Download ${app.resumeOriginalName}`}
                              download={app.resumeOriginalName}
                            >
                              <span className="download-icon">⬇</span>
                              <span>Download PDF</span>
                            </a>
                            <div className="resume-meta">
                              <a
                                href={app.resumeUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="resume-preview-link"
                              >
                                View File ({formatFileSize(app.resumeSize)})
                              </a>
                            </div>
                          </div>
                        </td>

                        {/* Delete Application */}
                        <td>
                          <button
                            className="admin-action-btn admin-action-delete"
                            onClick={() => handleDeleteApplication(app._id, app.name)}
                            title="Delete Application"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}

        {/* ══════════════════════════════════════════
            TAB 2: MANAGE JOB OPENINGS
            ══════════════════════════════════════════ */}
        {activeTab === "jobs" && (
          <div className="jobs-management-grid">
            {/* ── ADD / EDIT JOB FORM ── */}
            <section className="admin-card">
              <h2 className="admin-card-title">
                {editJobId ? "✏️ Edit Job Position" : "➕ Add New Job Opening"}
              </h2>

              <form onSubmit={handleJobSubmit} className="admin-form">
                <div className="admin-form-row">
                  <div className="admin-form-group">
                    <label htmlFor="a-title">Job Title *</label>
                    <input
                      id="a-title"
                      type="text"
                      placeholder="e.g. In-house Research Analyst"
                      value={jobForm.title}
                      onChange={(e) => setJobForm({ ...jobForm, title: e.target.value })}
                      required
                    />
                  </div>
                  <div className="admin-form-group">
                    <label htmlFor="a-dept">Department</label>
                    <input
                      id="a-dept"
                      type="text"
                      placeholder="e.g. Research, Land Acquisition, Sales"
                      value={jobForm.department}
                      onChange={(e) => setJobForm({ ...jobForm, department: e.target.value })}
                    />
                  </div>
                </div>

                <div className="admin-form-row">
                  <div className="admin-form-group">
                    <label htmlFor="a-location">Location</label>
                    <input
                      id="a-location"
                      type="text"
                      placeholder="e.g. Jaipur"
                      value={jobForm.location}
                      onChange={(e) => setJobForm({ ...jobForm, location: e.target.value })}
                    />
                  </div>
                  <div className="admin-form-group">
                    <label htmlFor="a-count">Number of Openings</label>
                    <input
                      id="a-count"
                      type="number"
                      min={1}
                      value={jobForm.count}
                      onChange={(e) => setJobForm({ ...jobForm, count: Number(e.target.value) })}
                    />
                  </div>
                </div>

                <div className="admin-form-group">
                  <label htmlFor="a-desc">Job Description (optional)</label>
                  <textarea
                    id="a-desc"
                    rows={3}
                    placeholder="Brief description of the role, responsibilities, requirements..."
                    value={jobForm.description}
                    onChange={(e) => setJobForm({ ...jobForm, description: e.target.value })}
                  />
                </div>

                <div className="admin-form-actions">
                  <button type="submit" className="admin-btn admin-btn--primary" disabled={savingJob}>
                    {savingJob ? "Saving..." : editJobId ? "Update Job Opening" : "Publish Job Opening →"}
                  </button>
                  {editJobId && (
                    <button
                      type="button"
                      className="admin-btn admin-btn--ghost"
                      onClick={() => {
                        setEditJobId(null);
                        setJobForm(EMPTY_JOB_FORM);
                      }}
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </section>

            {/* ── JOB LIST ── */}
            <section className="admin-card">
              <h2 className="admin-card-title">📋 Published Job Positions ({jobs.length})</h2>

              {loadingJobs ? (
                <div className="admin-loading">Loading jobs...</div>
              ) : jobs.length === 0 ? (
                <div className="admin-empty">No job positions yet. Add one using the form above.</div>
              ) : (
                <div className="admin-table-wrap">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>#</th>
                        <th>Title</th>
                        <th>Department</th>
                        <th>Location</th>
                        <th>Vacancies</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {jobs.map((job, i) => (
                        <tr key={job._id} className={!job.isActive ? "admin-row--inactive" : ""}>
                          <td className="admin-td-num">{i + 1}</td>
                          <td className="admin-td-title">{job.title}</td>
                          <td>{job.department}</td>
                          <td>{job.location}</td>
                          <td className="admin-td-center">{job.count}</td>
                          <td>
                            <span
                              className={`admin-badge ${
                                job.isActive ? "admin-badge--active" : "admin-badge--inactive"
                              }`}
                            >
                              {job.isActive ? "Active" : "Inactive"}
                            </span>
                          </td>
                          <td className="admin-td-actions">
                            <button
                              className="admin-action-btn admin-action-edit"
                              onClick={() => handleEditJob(job)}
                            >
                              Edit
                            </button>
                            <button
                              className="admin-action-btn admin-action-toggle"
                              onClick={() => handleToggleJob(job)}
                            >
                              {job.isActive ? "Deactivate" : "Activate"}
                            </button>
                            <button
                              className="admin-action-btn admin-action-delete"
                              onClick={() => handleDeleteJob(job._id, job.title)}
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
