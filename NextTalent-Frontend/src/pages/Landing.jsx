import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Landing() {
  const { isAuthenticated, role } = useAuth();

  const primaryCta = !isAuthenticated
    ? { to: "/register", label: "Get started — it's free" }
    : role === "RECRUITER"
    ? { to: "/recruiter/dashboard", label: "Go to dashboard" }
    : { to: "/jobs", label: "Browse jobs" };

  return (
    <div className="page" style={{ paddingTop: 0 }}>
      {/* Hero */}
      <section style={{ background: "linear-gradient(180deg, var(--color-primary-light) 0%, var(--color-bg) 100%)" }}>
        <div className="container" style={{ padding: "80px 24px 64px", textAlign: "center" }}>
          <span className="badge badge-blue mb-16">Hiring, simplified</span>
          <h1 style={{ fontSize: 44, fontWeight: 800, margin: "16px 0 16px", lineHeight: 1.15 }}>
            Find your next role.<br />Hire your next great hire.
          </h1>
          <p className="text-muted" style={{ fontSize: 18, maxWidth: 560, margin: "0 auto 32px" }}>
            NextTalent connects candidates with companies hiring right now —
            build your profile, apply in seconds, and track every application in one place.
          </p>
          <div className="flex-center gap-12" style={{ flexWrap: "wrap" }}>
            <Link to={primaryCta.to} className="btn btn-primary" style={{ padding: "12px 28px", fontSize: 15 }}>
              {primaryCta.label}
            </Link>
            {!isAuthenticated && (
              <Link to="/login" className="btn btn-outline" style={{ padding: "12px 28px", fontSize: 15 }}>
                I already have an account
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* For candidates / recruiters */}
      <section className="container" style={{ padding: "64px 24px" }}>
        <div className="grid grid-2">
          <div className="card card-pad">
            <span className="badge badge-green mb-16">For candidates</span>
            <h3 style={{ margin: "8px 0" }}>Build a profile that gets noticed</h3>
            <p className="text-muted">
              Add your education, experience, projects and skills once — then apply to jobs
              with a single click and track every application's status from your dashboard.
            </p>
            {!isAuthenticated ? (
              <Link to="/register" className="btn btn-outline btn-sm mt-8">Create candidate account</Link>
            ) : role !== "RECRUITER" ? (
              <Link to="/jobs" className="btn btn-outline btn-sm mt-8">Browse jobs</Link>
            ) : null}
          </div>

          <div className="card card-pad">
            <span className="badge badge-blue mb-16">For recruiters</span>
            <h3 style={{ margin: "8px 0" }}>Post jobs and manage applicants</h3>
            <p className="text-muted">
              Publish openings in minutes, review candidate profiles, and move applicants
              through your pipeline — all from a single recruiter dashboard.
            </p>
            {!isAuthenticated ? (
              <Link to="/register" className="btn btn-outline btn-sm mt-8">Create recruiter account</Link>
            ) : role === "RECRUITER" ? (
              <Link to="/recruiter/dashboard" className="btn btn-outline btn-sm mt-8">Go to dashboard</Link>
            ) : null}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="container" style={{ padding: "0 24px 80px" }}>
        <h2 className="text-center" style={{ fontSize: 28, marginBottom: 32 }}>How it works</h2>
        <div className="grid grid-2" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))" }}>
          {[
            { step: "1", title: "Create your account", text: "Sign up as a candidate or recruiter in seconds." },
            { step: "2", title: "Set up your profile / post a job", text: "Candidates build a profile; recruiters publish openings." },
            { step: "3", title: "Apply or review", text: "Candidates apply with one click; recruiters review applicants." },
            { step: "4", title: "Track progress", text: "Follow application status from application to hire." },
          ].map((s) => (
            <div className="card card-pad" key={s.step}>
              <div
                className="flex-center"
                style={{ width: 36, height: 36, borderRadius: 999, background: "var(--color-primary)", color: "#fff", fontWeight: 700, marginBottom: 12 }}
              >
                {s.step}
              </div>
              <h4 style={{ margin: "0 0 8px" }}>{s.title}</h4>
              <p className="text-muted" style={{ margin: 0, fontSize: 14 }}>{s.text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}