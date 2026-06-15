import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getRecruiterDashboard } from "../api/endpoints";
import { Spinner, EmptyState, ErrorAlert, extractErrorMessage } from "../components/Common";

export default function RecruiterDashboard() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getRecruiterDashboard()
      .then((res) => setJobs(res.data?.data || []))
      .catch((err) => setError(extractErrorMessage(err)))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="page">
      <div className="container">
        <div className="page-header flex-between">
          <div>
            <h1 className="page-title">Recruiter Dashboard</h1>
            <p className="page-subtitle">Manage your job postings and applications</p>
          </div>
          <Link to="/recruiter/post-job" className="btn btn-primary">+ Post a job</Link>
        </div>

        <ErrorAlert message={error} />

        {loading ? (
          <Spinner />
        ) : jobs.length === 0 ? (
          <EmptyState title="No jobs posted yet" subtitle="Post your first job to start receiving applications." />
        ) : (
          <div className="grid grid-2">
            {jobs.map((job) => (
              <div className="card card-pad" key={job.jobId}>
                <h3 style={{ margin: "0 0 8px" }}>{job.jobTitle}</h3>
                <p className="text-muted" style={{ margin: "0 0 16px" }}>
                  {job.totalApplications} application{job.totalApplications === 1 ? "" : "s"}
                </p>
                <Link to={`/recruiter/jobs/${job.jobId}/applications`} className="btn btn-outline btn-sm">
                  View applications
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
