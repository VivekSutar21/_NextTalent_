import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAllJobs } from "../api/endpoints";
import { Spinner, EmptyState, ErrorAlert, extractErrorMessage } from "../components/Common";

export default function JobList() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    getAllJobs()
      .then((res) => setJobs(res.data?.data || []))
      .catch((err) => setError(extractErrorMessage(err)))
      .finally(() => setLoading(false));
  }, []);

  const filtered = jobs.filter((j) => {
    const q = search.toLowerCase();
    return (
      j.title?.toLowerCase().includes(q) ||
      j.company?.toLowerCase().includes(q) ||
      j.location?.toLowerCase().includes(q)
    );
  });

  return (
    <div className="page">
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">Find your next opportunity</h1>
          <p className="page-subtitle">Browse open roles from companies hiring on NextTalent</p>
        </div>

        <div className="form-group" style={{ maxWidth: 420 }}>
          <input
            type="text"
            placeholder="Search by title, company or location..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <ErrorAlert message={error} />

        {loading ? (
          <Spinner />
        ) : filtered.length === 0 ? (
          <EmptyState title="No jobs found" subtitle="Try adjusting your search or check back later." />
        ) : (
          <div className="grid grid-2 mt-16">
            {filtered.map((job) => (
              <Link key={job.id} to={`/jobs/${job.id}`} style={{ textDecoration: "none" }}>
                <div className="card job-card">
                  <div>
                    <h3 className="job-card-title">{job.title}</h3>
                    <p className="job-card-company">{job.company}</p>
                  </div>
                  <div className="job-meta">
                    {job.location && <span className="badge badge-gray">{job.location}</span>}
                    {job.jobType && <span className="badge badge-blue">{job.jobType}</span>}
                    {job.experienceLevel && <span className="badge badge-green">{job.experienceLevel}</span>}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
