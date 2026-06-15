import { useEffect, useState } from "react";
import { getMyApplications } from "../api/endpoints";
import { Spinner, EmptyState, ErrorAlert, StatusBadge, extractErrorMessage } from "../components/Common";

export default function MyApplications() {
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getMyApplications()
      .then((res) => setApps(res.data?.data || []))
      .catch((err) => setError(extractErrorMessage(err)))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="page">
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">My Applications</h1>
          <p className="page-subtitle">Track the status of jobs you've applied to</p>
        </div>

        <ErrorAlert message={error} />

        {loading ? (
          <Spinner />
        ) : apps.length === 0 ? (
          <EmptyState title="No applications yet" subtitle="Browse jobs and apply to see them listed here." />
        ) : (
          <div className="card">
            <table className="table">
              <thead>
                <tr>
                  <th>Job Title</th>
                  <th>Company</th>
                  <th>Notice Period</th>
                  <th>Availability</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {apps.map((app, i) => (
                  <tr key={app.applicationId || app.id || i}>
                    <td>{app.jobTitle || app.title || "—"}</td>
                    <td>{app.company || "—"}</td>
                    <td>{app.noticePeriod || "—"}</td>
                    <td>{app.availability || "—"}</td>
                    <td><StatusBadge status={app.status} /></td>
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
