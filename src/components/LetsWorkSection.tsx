"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";

interface Job {
  _id: string;
  title: string;
  location: string;
}

export default function LetsWorkSection() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [position, setPosition] = useState("");
  const [location, setLocation] = useState("Jaipur");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [fileName, setFileName] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{ text: string; type: "success" | "error" } | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const locations = ["Jaipur", "Delhi NCR", "Mumbai", "Remote"];

  useEffect(() => {
    fetch("/api/jobs")
      .then((r) => r.json())
      .then((data) => {
        if (data.success && data.jobs.length > 0) {
          setJobs(data.jobs);
          setPosition(data.jobs[0].title);
        }
      })
      .catch(console.error);
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      const file = e.target.files[0];
      // Max 15MB file limit
      if (file.size > 15 * 1024 * 1024) {
        setStatusMessage({ text: "File size exceeds 15MB limit. Please choose a smaller file.", type: "error" });
        return;
      }
      setSelectedFile(file);
      setFileName(file.name);
      setStatusMessage(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      setStatusMessage({ text: "Please enter your full name.", type: "error" });
      return;
    }
    if (!email.trim() || !email.includes("@")) {
      setStatusMessage({ text: "Please enter a valid email address.", type: "error" });
      return;
    }
    if (!phone.trim()) {
      setStatusMessage({ text: "Please enter your phone number.", type: "error" });
      return;
    }
    if (!position.trim()) {
      setStatusMessage({ text: "Please select a job profile.", type: "error" });
      return;
    }
    if (!selectedFile) {
      setStatusMessage({ text: "Please upload your resume (PDF / Doc / Image).", type: "error" });
      return;
    }

    setSubmitting(true);
    setStatusMessage(null);

    try {
      const formData = new FormData();
      formData.append("name", name.trim());
      formData.append("email", email.trim().toLowerCase());
      formData.append("phone", phone.trim());
      formData.append("position", position.trim());
      formData.append("location", location.trim());
      formData.append("resume", selectedFile);

      const res = await fetch("/api/applications", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (data.success) {
        setStatusMessage({
          text: `Thank you, ${name}! Your application for "${position}" has been received. Our team will review your resume and get back to you shortly.`,
          type: "success",
        });
        // Reset form
        setName("");
        setEmail("");
        setPhone("");
        setSelectedFile(null);
        setFileName("");
        if (fileRef.current) fileRef.current.value = "";
      } else {
        setStatusMessage({
          text: data.message || "Failed to submit application. Please try again.",
          type: "error",
        });
      }
    } catch (err) {
      console.error("Submission error:", err);
      setStatusMessage({
        text: "Network error occurred. Please check your connection and try again.",
        type: "error",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="lets-work-section" id="apply-form" aria-label="Apply for a job">
      {/* Left: Team image */}
      <div className="lets-work-image-side">
        <Image
          src="/team-huddle.jpg"
          alt="UrbanGaon team working together"
          fill
          sizes="50vw"
          style={{ objectFit: "cover" }}
          priority
        />
      </div>

      {/* Right: Application form */}
      <div className="lets-work-form-side">
        <h2 className="lets-work-title">Let&apos;s work together</h2>

        {statusMessage && (
          <div
            className={`apply-status-alert ${
              statusMessage.type === "success" ? "apply-status-success" : "apply-status-error"
            }`}
          >
            <span className="apply-status-icon">
              {statusMessage.type === "success" ? "✓" : "⚠"}
            </span>
            <p>{statusMessage.text}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          {/* Candidate Name & Contact Row */}
          <div className="form-row-two">
            <div className="form-group">
              <label className="form-label" htmlFor="candidate-name">
                Full Name *
              </label>
              <input
                id="candidate-name"
                type="text"
                className="form-input"
                placeholder="e.g. Rahul Sharma"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="candidate-phone">
                Phone Number *
              </label>
              <input
                id="candidate-phone"
                type="tel"
                className="form-input"
                placeholder="e.g. +91 98765 43210"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="candidate-email">
              Email Address *
            </label>
            <input
              id="candidate-email"
              type="email"
              className="form-input"
              placeholder="e.g. rahul.sharma@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {/* Job Position — pulled dynamically from MongoDB */}
          <div className="form-group">
            <label className="form-label" htmlFor="job-position">
              Job Profile *
            </label>
            <select
              id="job-position"
              className="form-select"
              value={position}
              onChange={(e) => setPosition(e.target.value)}
            >
              {jobs.length === 0 ? (
                <option value="In-house Research Analyst">In-house Research Analyst</option>
              ) : (
                jobs.map((job) => (
                  <option key={job._id} value={job.title}>
                    {job.title}
                  </option>
                ))
              )}
            </select>
          </div>

          {/* Location */}
          <div className="form-group">
            <label className="form-label" htmlFor="job-location">
              Location
            </label>
            <select
              id="job-location"
              className="form-select"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            >
              {locations.map((l) => (
                <option key={l} value={l}>
                  {l}
                </option>
              ))}
            </select>
          </div>

          {/* Upload CV */}
          <div className="form-group">
            <label className="form-label" htmlFor="cv-upload">
              Upload Your CV (PDF / Doc / Docx / Image) *
            </label>
            <div
              className="form-file-label"
              onClick={() => fileRef.current?.click()}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && fileRef.current?.click()}
              aria-label="Upload CV file"
            >
              <span className="file-choose-btn">Choose File</span>
              <span className="file-placeholder" title={fileName}>
                {fileName || "No File Chosen"}
              </span>
            </div>
            <input
              ref={fileRef}
              type="file"
              id="cv-upload"
              accept=".pdf,.doc,.docx,.png,.jpg,.jpeg"
              onChange={handleFileChange}
              style={{ display: "none" }}
            />
          </div>

          <button
            type="submit"
            id="apply-now-btn"
            className="apply-btn"
            disabled={submitting}
          >
            {submitting ? "SUBMITTING..." : "APPLY NOW"}
          </button>
        </form>
      </div>
    </section>
  );
}
