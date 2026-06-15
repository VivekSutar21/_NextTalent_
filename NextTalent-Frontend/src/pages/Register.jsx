import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../api/endpoints";
import { ErrorAlert, SuccessAlert, extractErrorMessage } from "../components/Common";

export default function Register() {
  const [form, setForm] = useState({ email: "", password: "", role: "CANDIDATE", companyName: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);
    try {
      const payload = { ...form };
      if (payload.role !== "RECRUITER") delete payload.companyName;
      await registerUser(payload);
      setSuccess("Account created successfully. You can now sign in.");
      setTimeout(() => navigate("/login"), 1200);
    } catch (err) {
      setError(extractErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card card card-pad">
        <h1 className="auth-title">Create your account</h1>
        <p className="auth-subtitle">Join NextTalent as a candidate or recruiter</p>

        <ErrorAlert message={error} />
        <SuccessAlert message={success} />

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>I am a</label>
            <select name="role" value={form.role} onChange={handleChange}>
              <option value="CANDIDATE">Candidate — looking for a job</option>
              <option value="RECRUITER">Recruiter — hiring talent</option>
            </select>
          </div>

          {form.role === "RECRUITER" && (
            <div className="form-group">
              <label>Company name</label>
              <input type="text" name="companyName" required value={form.companyName} onChange={handleChange} placeholder="Acme Inc." />
            </div>
          )}

          <div className="form-group">
            <label>Email</label>
            <input type="email" name="email" required value={form.email} onChange={handleChange} placeholder="you@example.com" />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" name="password" required minLength={6} value={form.password} onChange={handleChange} placeholder="At least 6 characters" />
          </div>

          <button className="btn btn-primary btn-block" disabled={loading}>
            {loading ? "Creating account..." : "Create account"}
          </button>
        </form>

        <p className="text-center mt-16 text-muted" style={{ fontSize: 14 }}>
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
