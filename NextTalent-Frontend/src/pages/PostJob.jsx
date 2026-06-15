import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createJob } from "../api/endpoints";
import { ErrorAlert, SuccessAlert, extractErrorMessage } from "../components/Common";

const initial = {
  title: "",
  location: "",
  jobType: "Full-time",
  experienceLevel: "Mid",
  description: "",
  requirements: "",
  requiredSkills: [],
  salaryMin: "",
  salaryMax: "",
  remoteAllowed: false,
};

export default function PostJob() {
  const [form, setForm] = useState(initial);
  const [skillInput, setSkillInput] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const addSkill = () => {
    const val = skillInput.trim();
    if (val && !form.requiredSkills.includes(val)) {
      setForm({ ...form, requiredSkills: [...form.requiredSkills, val] });
    }
    setSkillInput("");
  };
  const removeSkill = (skill) => setForm({ ...form, requiredSkills: form.requiredSkills.filter((s) => s !== skill) });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setSaving(true);
    try {
      const payload = {
        ...form,
        salaryMin: form.salaryMin ? Number(form.salaryMin) : null,
        salaryMax: form.salaryMax ? Number(form.salaryMax) : null,
      };
      await createJob(payload);
      setSuccess("Job posted successfully!");
      setTimeout(() => navigate("/recruiter/dashboard"), 1000);
    } catch (err) {
      setError(extractErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="page">
      <div className="container" style={{ maxWidth: 700 }}>
        <div className="page-header">
          <h1 className="page-title">Post a new job</h1>
          <p className="page-subtitle">Fill in the details below to publish a job listing</p>
        </div>

        <ErrorAlert message={error} />
        <SuccessAlert message={success} />

        <div className="card card-pad">
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Job title</label>
              <input name="title" required value={form.title} onChange={handleChange} placeholder="e.g. Senior Backend Engineer" />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Location</label>
                <input name="location" required value={form.location} onChange={handleChange} placeholder="e.g. Bengaluru, India" />
              </div>
              <div className="form-group">
                <label>Job type</label>
                <select name="jobType" value={form.jobType} onChange={handleChange}>
                  <option>Full-time</option>
                  <option>Part-time</option>
                  <option>Contract</option>
                  <option>Internship</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Experience level</label>
                <select name="experienceLevel" value={form.experienceLevel} onChange={handleChange}>
                  <option>Entry</option>
                  <option>Mid</option>
                  <option>Senior</option>
                  <option>Lead</option>
                </select>
              </div>
              <div className="form-group">
                <label>Salary min</label>
                <input type="number" name="salaryMin" value={form.salaryMin} onChange={handleChange} placeholder="e.g. 800000" />
              </div>
              <div className="form-group">
                <label>Salary max</label>
                <input type="number" name="salaryMax" value={form.salaryMax} onChange={handleChange} placeholder="e.g. 1500000" />
              </div>
            </div>

            <div className="form-group">
              <label className="flex gap-8" style={{ alignItems: "center", fontWeight: 500 }}>
                <input type="checkbox" style={{ width: "auto" }} name="remoteAllowed" checked={form.remoteAllowed} onChange={handleChange} />
                Remote work allowed
              </label>
            </div>

            <div className="form-group">
              <label>Description</label>
              <textarea name="description" required value={form.description} onChange={handleChange} placeholder="Describe the role, responsibilities..." />
            </div>

            <div className="form-group">
              <label>Requirements</label>
              <textarea name="requirements" value={form.requirements} onChange={handleChange} placeholder="List the qualifications required..." />
            </div>

            <div className="form-group">
              <label>Required skills</label>
              <div className="flex gap-8 mb-16">
                <input
                  value={skillInput}
                  onChange={(e) => setSkillInput(e.target.value)}
                  onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addSkill(); } }}
                  placeholder="e.g. Java, Spring Boot"
                />
                <button type="button" className="btn btn-outline" onClick={addSkill}>Add</button>
              </div>
              <div className="chip-list">
                {form.requiredSkills.map((skill) => (
                  <span key={skill} className="chip">
                    {skill}
                    <button type="button" onClick={() => removeSkill(skill)}>&times;</button>
                  </span>
                ))}
              </div>
            </div>

            <button className="btn btn-primary" disabled={saving}>{saving ? "Posting..." : "Post job"}</button>
          </form>
        </div>
      </div>
    </div>
  );
}
