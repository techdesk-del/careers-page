"use client";

import { useState, useEffect } from "react";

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

const EMPTY_FORM = {
  title: "",
  department: "Real Estate",
  location: "Jaipur",
  count: 1,
  description: "",
};

export default function AdminPage() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [form, setForm] = useState(EMPTY_FORM);
  const [editId, setEditId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{ msg: string; type: "success" | "error" } | null>(null);

  const showToast = (msg: string, type: "success" | "error" = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const fetchJobs = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/jobs");
      const data = await res.json();
      if (data.success) setJobs(data.jobs);
    } catch {
      showToast("Failed to load jobs", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchJobs(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) return showToast("Job title is required", "error");

    setSaving(true);
    try {
      const url = editId ? `/api/jobs/${editId}` : "/api/jobs";
      const method = editId ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          "x-admin-secret": ADMIN_SECRET,
        },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.success) {
        showToast(editId ? "Job updated!" : "Job added successfully!");
        setForm(EMPTY_FORM);
        setEditId(null);
        fetchJobs();
      } else {
        showToast(data.message || "Something went wrong", "error");
      }
    } catch {
      showToast("Network error", "error");
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (job: Job) => {
    setEditId(job._id);
    setForm({
      title: job.title,
      department: job.department,
      location: job.location,
      count: job.count,
      description: job.description,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleToggle = async (job: Job) => {
    try {
      const res = await fetch(`/api/jobs/${job._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json", "x-admin-secret": ADMIN_SECRET },
        body: JSON.stringify({ isActive: !job.isActive }),
      });
      const data = await res.json();
      if (data.success) { showToast(`Job ${job.isActive ? "deactivated" : "activated"}!`); fetchJobs(); }
    } catch { showToast("Failed to toggle", "error"); }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this job?")) return;
    try {
      const res = await fetch(`/api/jobs/${id}`, {
        method: "DELETE",
        headers: { "x-admin-secret": ADMIN_SECRET },
      });
      const data = await res.json();
      if (data.success) { showToast("Job deleted!"); fetchJobs(); }
    } catch { showToast("Failed to delete", "error"); }
  };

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
          <div className="admin-logo">
            <svg width="32" height="32" viewBox="0 0 40 40" fill="none">
              <circle cx="20" cy="20" r="20" fill="#2196F3" />
              <path d="M20 10L9 20H13V30H18V23H22V30H27V20H31L20 10Z" fill="white" />
            </svg>
            <div>
              <div className="admin-logo-name">UrbanGaon</div>
              <div className="admin-logo-sub">Admin Panel</div>
            </div>
          </div>
          <a href="/" className="admin-view-site" target="_blank" rel="noopener noreferrer">
            ← View Careers Page
          </a>
        </div>
      </header>

      <div className="admin-body">
        {/* ── ADD / EDIT FORM ── */}
        <section className="admin-card">
          <h2 className="admin-card-title">
            {editId ? "✏️ Edit Job Position" : "➕ Add New Job Position"}
          </h2>

          <form onSubmit={handleSubmit} className="admin-form">
            <div className="admin-form-row">
              <div className="admin-form-group">
                <label htmlFor="a-title">Job Title *</label>
                <input
                  id="a-title"
                  type="text"
                  placeholder="e.g. In-house Research Analyst"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  required
                />
              </div>
              <div className="admin-form-group">
                <label htmlFor="a-dept">Department</label>
                <input
                  id="a-dept"
                  type="text"
                  placeholder="e.g. Research, Sales"
                  value={form.department}
                  onChange={(e) => setForm({ ...form, department: e.target.value })}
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
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                />
              </div>
              <div className="admin-form-group">
                <label htmlFor="a-count">Number of Openings</label>
                <input
                  id="a-count"
                  type="number"
                  min={1}
                  value={form.count}
                  onChange={(e) => setForm({ ...form, count: Number(e.target.value) })}
                />
              </div>
            </div>

            <div className="admin-form-group">
              <label htmlFor="a-desc">Job Description (optional)</label>
              <textarea
                id="a-desc"
                rows={3}
                placeholder="Brief description of the role..."
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
              />
            </div>

            <div className="admin-form-actions">
              <button type="submit" className="admin-btn admin-btn--primary" disabled={saving}>
                {saving ? "Saving..." : editId ? "Update Job" : "Add Job →"}
              </button>
              {editId && (
                <button
                  type="button"
                  className="admin-btn admin-btn--ghost"
                  onClick={() => { setEditId(null); setForm(EMPTY_FORM); }}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </section>

        {/* ── JOB LIST ── */}
        <section className="admin-card">
          <h2 className="admin-card-title">📋 All Job Positions</h2>

          {loading ? (
            <div className="admin-loading">Loading...</div>
          ) : jobs.length === 0 ? (
            <div className="admin-empty">No job positions yet. Add one above.</div>
          ) : (
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Title</th>
                    <th>Department</th>
                    <th>Location</th>
                    <th>Openings</th>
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
                        <span className={`admin-badge ${job.isActive ? "admin-badge--active" : "admin-badge--inactive"}`}>
                          {job.isActive ? "Active" : "Inactive"}
                        </span>
                      </td>
                      <td className="admin-td-actions">
                        <button className="admin-action-btn admin-action-edit" onClick={() => handleEdit(job)}>Edit</button>
                        <button className="admin-action-btn admin-action-toggle" onClick={() => handleToggle(job)}>
                          {job.isActive ? "Deactivate" : "Activate"}
                        </button>
                        <button className="admin-action-btn admin-action-delete" onClick={() => handleDelete(job._id)}>Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
