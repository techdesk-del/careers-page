"use client";

import { useEffect, useState } from "react";

interface Job {
  _id: string;
  title: string;
  count: number;
  location: string;
}

export default function CurrentOpenings() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/jobs")
      .then((r) => r.json())
      .then((data) => {
        if (data.success) setJobs(data.jobs);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="openings-section" id="current-openings" aria-label="Current job openings">
      <div className="openings-inner">
        <div>
          <h2 className="openings-title">Current Openings</h2>

          {loading ? (
            <p className="openings-loading">Loading positions...</p>
          ) : jobs.length === 0 ? (
            <p className="openings-empty">No openings at the moment. Check back soon!</p>
          ) : (
            <ol className="openings-list">
              {jobs.map((job, i) => (
                <li key={job._id}>
                  <a href="#apply-form">
                    {i + 1}) {job.title}-{job.count}
                  </a>
                </li>
              ))}
            </ol>
          )}
        </div>

        <div className="openings-email-block">
          <p>
            If you think this{" "}
            <span className="email-highlight">looks</span> like the job you
            would want, drop us an email at
          </p>
          <a href="mailto:info@urbangaon.com" id="careers-email-link">
            info@urbangaon.com
          </a>
        </div>
      </div>
    </section>
  );
}
