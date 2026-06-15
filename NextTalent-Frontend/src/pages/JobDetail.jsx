import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getJobById, applyForJob } from "../api/endpoints";
import { useAuth } from "../context/AuthContext";
import { Spinner, ErrorAlert, SuccessAlert, extractErrorMessage } from "../components/Common";

export default function JobDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated, role } = useAuth();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showApply, setShowApply] = useState(false);
  const [applyForm, setApplyForm] = useState({ noticePeriod: "", availability: "", coverLetter: "" });
  const [applying, setApplying] = useState(false);
  const [applyError, setApplyError] = useState("");
  const [applySuccess, setApplySuccess] = useState("");

  useEffect(() => {
    getJobById(id)
      .then((res) => setJob(res.data?.data))
      .catch((err) => setError(extractErrorMessage(err)))
      .finally(() => setLoading(false));
  }, [id]);

  const handleApplyClick = () => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }
    setShowApply(true);
  };

  const handleApplyChange = (e) => setApplyForm({ ...applyForm, [e.target.name]: e.target.value });

  const handleApplySubmit = async (e) => {
    e.preventDefault();
    setApplyError("");
    setApplying(true);
    try {
      await applyForJob({ jobId: id, ...applyForm });
      setApplySuccess("Application submitted successfully!");
      setShowApply(false);
    } catch (err) {
      setApplyError(extractErrorMessage(err));
    } finally {
      setApplying(false);
    }
  };

  if (loading) return <div className="page"><div className="container"><Spinner /></div></div>;
  if (error) return <div className="page"><div className="container"><ErrorAlert message={error} /></div></div>;
  if (!job) return null;

  return (
    <div className="page">
      <div className="container" style={{ maxWidth: 760 }}>
        <SuccessAlert message={applySuccess} />

        <div className="card card-pad">
          <div className="flex-between" style={{ flexWrap: "wrap", gap: 12 }}>
            <div>
              <h1 style={{ margin: 0, fontSize: 24 }}>{job.title}</h1>
              <p className="text-muted mt-8" style={{ margin: 0 }}>{job.company} · {job.location}</p>
            </div>
            {role !== "RECRUITER" && (
              <button className="btn btn-primary" onClick={handleApplyClick} disabled={!!applySuccess}>
                {applySuccess ? "Applied" : "Apply now"}
              </button>
            )}
          </div>

          <div className="job-meta mt-16">
            {(job.salaryMin || job.salaryMax) && (
              <span className="badge badge-green">
                ₹{job.salaryMin?.toLocaleString?.() ?? job.salaryMin} - ₹{job.salaryMax?.toLocaleString?.() ?? job.salaryMax}
              </span>
            )}
          </div>

          {job.requiredSkills?.length > 0 && (
            <>
              <h3 className="section-title">Required skills</h3>
              <div className="chip-list">
                {job.requiredSkills.map((skill, i) => (
                  <span key={i} className="chip">{skill}</span>
                ))}
              </div>
            </>
          )}

          <h3 className="section-title">Description</h3>
          <p style={{ whiteSpace: "pre-wrap", lineHeight: 1.6 }}>{job.description}</p>

          {job.requirements && (
            <>
              <h3 className="section-title">Requirements</h3>
              <p style={{ whiteSpace: "pre-wrap", lineHeight: 1.6 }}>{job.requirements}</p>
            </>
          )}
        </div>

        {showApply && (
          <div className="card card-pad mt-24">
            <h3 style={{ marginTop: 0 }}>Apply for {job.title}</h3>
            <ErrorAlert message={applyError} />
            <form onSubmit={handleApplySubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>Notice period</label>
                  <input type="text" name="noticePeriod" placeholder="e.g. 30 days" value={applyForm.noticePeriod} onChange={handleApplyChange} required />
                </div>
                <div className="form-group">
                  <label>Availability</label>
                  <input type="text" name="availability" placeholder="e.g. Immediate" value={applyForm.availability} onChange={handleApplyChange} required />
                </div>
              </div>
              <div className="form-group">
                <label>Cover letter</label>
                <textarea name="coverLetter" placeholder="Tell the recruiter why you're a great fit..." value={applyForm.coverLetter} onChange={handleApplyChange} required />
              </div>
              <div className="flex gap-12">
                <button className="btn btn-primary" disabled={applying}>{applying ? "Submitting..." : "Submit application"}</button>
                <button type="button" className="btn btn-outline" onClick={() => setShowApply(false)}>Cancel</button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
