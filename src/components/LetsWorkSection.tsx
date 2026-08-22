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
  const [position, setPosition] = useState("");
  const [location, setLocation] = useState("All Locations");
  const [fileName, setFileName] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const locations = ["All Locations", "Jaipur", "Delhi NCR", "Mumbai"];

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
    if (e.target.files?.[0]) setFileName(e.target.files[0].name);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      alert(`Application for "${position}" submitted successfully! We'll be in touch.`);
      setSubmitting(false);
      setFileName("");
    }, 800);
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
        />
      </div>

      {/* Right: Application form */}
      <div className="lets-work-form-side">
        <h2 className="lets-work-title">Let&apos;s work together</h2>

        <form onSubmit={handleSubmit} noValidate>
          {/* Job Position — pulled from MongoDB */}
          <div className="form-group">
            <label className="form-label" htmlFor="job-position">Job Profile</label>
            <select
              id="job-position"
              className="form-select"
              value={position}
              onChange={(e) => setPosition(e.target.value)}
            >
              {jobs.length === 0 ? (
                <option value="">Loading positions...</option>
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
            <label className="form-label" htmlFor="job-location">Location</label>
            <select
              id="job-location"
              className="form-select"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            >
              {locations.map((l) => (
                <option key={l} value={l}>{l}</option>
              ))}
            </select>
          </div>

          {/* Upload CV */}
          <div className="form-group">
            <label className="form-label" htmlFor="cv-upload">
              Upload Your CV (PDF / Doc / Docx / Image)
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
              <span className="file-placeholder">{fileName || "No File Input"}</span>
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
