import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getApplicationDetail, updateApplicationStatus } from "../api/endpoints";
import { Spinner, ErrorAlert, SuccessAlert, StatusBadge, extractErrorMessage } from "../components/Common";

const STATUS_OPTIONS = ["APPLIED", "REVIEWED", "SHORTLISTED", "INTERVIEW", "REJECTED", "HIRED"];

export default function ApplicationDetail() {
  const { applicationId } = useParams();
  const [app, setApp] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [updating, setUpdating] = useState(false);

  const load = () => {
    getApplicationDetail(applicationId)
      .then((res) => setApp(res.data?.data))
      .catch((err) => setError(extractErrorMessage(err)))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, [applicationId]);

  const handleStatusChange = async (e) => {
    const status = e.target.value;
    setUpdating(true);
    setError("");
    setSuccess("");
    try {
      await updateApplicationStatus(applicationId, status);
      setApp({ ...app, status });
      setSuccess("Status updated");
    } catch (err) {
      setError(extractErrorMessage(err));
    } finally {
      setUpdating(false);
    }
  };

  if (loading) return <div className="page"><div className="container"><Spinner /></div></div>;
  if (error && !app) return <div className="page"><div className="container"><ErrorAlert message={error} /></div></div>;
  if (!app) return null;

  const c = app.candidate || {};

  return (
    <div className="page">
      <div className="container" style={{ maxWidth: 760 }}>
        <Link to="javascript:history.back()" className="text-muted" style={{ fontSize: 14 }}>&larr; Back</Link>

        <ErrorAlert message={error} />
        <SuccessAlert message={success} />

        <div className="card card-pad mt-16">
          <div className="flex-between" style={{ flexWrap: "wrap", gap: 12 }}>
            <div>
              <h1 style={{ margin: 0, fontSize: 22 }}>{c.fullName || "Candidate"}</h1>
              <p className="text-muted mt-8" style={{ margin: 0 }}>{c.headline}</p>
            </div>
            <div className="form-group" style={{ margin: 0, minWidth: 180 }}>
              <label>Application status</label>
              <select value={app.status} onChange={handleStatusChange} disabled={updating}>
                {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>

          <div className="job-meta mt-16">
            <StatusBadge status={app.status} />
            {c.location && <span className="badge badge-gray">{c.location}</span>}
            {c.experienceYears != null && <span className="badge badge-blue">{c.experienceYears} yrs experience</span>}
            {c.expectedCtc && <span className="badge badge-green">Expected: {c.expectedCtc}</span>}
          </div>

          <h3 className="section-title">Application details</h3>
          <div className="form-row">
            <div><strong>Notice period:</strong> {app.noticePeriod || "—"}</div>
            <div><strong>Availability:</strong> {app.availability || "—"}</div>
          </div>
          {app.coverLetter && (
            <>
              <p className="mt-16" style={{ fontWeight: 600, marginBottom: 4 }}>Cover letter</p>
              <p style={{ whiteSpace: "pre-wrap", lineHeight: 1.6 }}>{app.coverLetter}</p>
            </>
          )}

          {c.summary && (
            <>
              <h3 className="section-title">Summary</h3>
              <p style={{ whiteSpace: "pre-wrap", lineHeight: 1.6 }}>{c.summary}</p>
            </>
          )}

          {c.skills?.length > 0 && (
            <>
              <h3 className="section-title">Skills</h3>
              <div className="chip-list">{c.skills.map((s, i) => <span key={i} className="chip">{s}</span>)}</div>
            </>
          )}

          {c.experience?.length > 0 && (
            <>
              <h3 className="section-title">Experience</h3>
              {c.experience.map((exp, i) => (
                <div key={i} className="entry-block">
                  <strong>{exp.role}</strong> at {exp.company} ({exp.startYear} - {exp.endYear || "Present"})
                  {exp.description && <p className="mt-8" style={{ margin: "8px 0 0" }}>{exp.description}</p>}
                </div>
              ))}
            </>
          )}

          {c.education?.length > 0 && (
            <>
              <h3 className="section-title">Education</h3>
              {c.education.map((edu, i) => (
                <div key={i} className="entry-block">
                  <strong>{edu.degree}</strong>{edu.fieldOfStudy ? ` in ${edu.fieldOfStudy}` : ""} — {edu.college} ({edu.startYear} - {edu.endYear})
                </div>
              ))}
            </>
          )}

          {c.projects?.length > 0 && (
            <>
              <h3 className="section-title">Projects</h3>
              {c.projects.map((proj, i) => (
                <div key={i} className="entry-block">
                  <strong>{proj.title}</strong>
                  {proj.description && <p style={{ margin: "8px 0" }}>{proj.description}</p>}
                  {proj.techStack?.length > 0 && (
                    <div className="chip-list mb-16">{proj.techStack.map((t, j) => <span key={j} className="chip">{t}</span>)}</div>
                  )}
                  {proj.githubLink && <a href={proj.githubLink} target="_blank" rel="noreferrer">{proj.githubLink}</a>}
                </div>
              ))}
            </>
          )}

          {c.certifications?.length > 0 && (
            <>
              <h3 className="section-title">Certifications</h3>
              {c.certifications.map((cert, i) => (
                <div key={i} className="entry-block">
                  <strong>{cert.name}</strong> — {cert.organization} ({cert.year})
                </div>
              ))}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
