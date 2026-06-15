import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getApplicationsForJob } from "../api/endpoints";
import { Spinner, EmptyState, ErrorAlert, StatusBadge, extractErrorMessage } from "../components/Common";

export default function JobApplications() {
  const { jobId } = useParams();
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getApplicationsForJob(jobId)
      .then((res) => setApps(res.data?.data || []))
      .catch((err) => setError(extractErrorMessage(err)))
      .finally(() => setLoading(false));
  }, [jobId]);

  return (
    <div className="page">
      <div className="container">
        <div className="page-header">
          <Link to="/recruiter/dashboard" className="text-muted" style={{ fontSize: 14 }}>&larr; Back to dashboard</Link>
          <h1 className="page-title mt-8">Applications</h1>
          <p className="page-subtitle">Review candidates who applied for this role</p>
        </div>

        <ErrorAlert message={error} />

        {loading ? (
          <Spinner />
        ) : apps.length === 0 ? (
          <EmptyState title="No applications yet" subtitle="Check back later for new applicants." />
        ) : (
          <div className="card">
            <table className="table">
              <thead>
                <tr>
                  <th>Candidate</th>
                  <th>Email</th>
                  <th>Status</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {apps.map((app) => (
                  <tr key={app.applicationId}>
                    <td>{app.candidateName}</td>
                    <td>{app.email}</td>
                    <td><StatusBadge status={app.status} /></td>
                    <td>
                      <Link to={`/recruiter/applications/${app.applicationId}`} className="btn btn-outline btn-sm">View</Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
