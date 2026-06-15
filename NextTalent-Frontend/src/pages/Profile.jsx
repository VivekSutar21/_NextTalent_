import { useEffect, useState } from "react";
import { getCandidateProfile, saveCandidateProfile } from "../api/endpoints";
import { Spinner, ErrorAlert, SuccessAlert, extractErrorMessage } from "../components/Common";

const emptyProfile = {
  fullName: "",
  phone: "",
  location: "",
  headline: "",
  summary: "",
  experienceYears: 0,
  currentCompany: "",
  currentRole: "",
  expectedCtc: "",
  skills: [],
  education: [],
  experience: [],
  projects: [],
  certifications: [],
};

const emptyEducation = { college: "", degree: "", fieldOfStudy: "", startYear: "", endYear: "" };
const emptyExperience = { company: "", role: "", description: "", startYear: "", endYear: "" };
const emptyProject = { title: "", description: "", techStack: [], githubLink: "" };
const emptyCertification = { name: "", organization: "", year: "" };

export default function Profile() {
  const [profile, setProfile] = useState(emptyProfile);
  const [skillInput, setSkillInput] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    getCandidateProfile()
      .then((res) => {
        const data = res.data?.data;
        if (data) {
          setProfile({
            ...emptyProfile,
            ...data,
            skills: data.skills || [],
            education: data.education || [],
            experience: data.experience || [],
            projects: data.projects || [],
            certifications: data.certifications || [],
          });
        }
      })
      .catch(() => {}) // new candidates may not have a profile yet
      .finally(() => setLoading(false));
  }, []);

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    setProfile({ ...profile, [name]: type === "number" ? Number(value) : value });
  };

  // ---- Skills ----
  const addSkill = () => {
    const val = skillInput.trim();
    if (val && !profile.skills.includes(val)) {
      setProfile({ ...profile, skills: [...profile.skills, val] });
    }
    setSkillInput("");
  };
  const removeSkill = (skill) => setProfile({ ...profile, skills: profile.skills.filter((s) => s !== skill) });

  // ---- Generic list helpers ----
  const updateList = (key, index, field, value) => {
    const list = [...profile[key]];
    list[index] = { ...list[index], [field]: value };
    setProfile({ ...profile, [key]: list });
  };
  const addItem = (key, emptyItem) => setProfile({ ...profile, [key]: [...profile[key], emptyItem] });
  const removeItem = (key, index) => setProfile({ ...profile, [key]: profile[key].filter((_, i) => i !== index) });

  // tech stack for projects (comma separated)
  const updateTechStack = (index, value) => {
    const techStack = value.split(",").map((s) => s.trim()).filter(Boolean);
    updateList("projects", index, "techStack", techStack);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setSaving(true);
    try {
      const payload = {
        ...profile,
        education: profile.education.map((x) => ({ ...x, startYear: Number(x.startYear) || 0, endYear: Number(x.endYear) || 0 })),
        experience: profile.experience.map((x) => ({ ...x, startYear: Number(x.startYear) || 0, endYear: Number(x.endYear) || 0 })),
        certifications: profile.certifications.map((x) => ({ ...x, year: Number(x.year) || 0 })),
      };
      await saveCandidateProfile(payload);
      setSuccess("Profile saved successfully!");
    } catch (err) {
      setError(extractErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="page"><div className="container"><Spinner /></div></div>;

  return (
    <div className="page">
      <div className="container" style={{ maxWidth: 760 }}>
        <div className="page-header">
          <h1 className="page-title">My Profile</h1>
          <p className="page-subtitle">Keep your profile updated so recruiters notice you</p>
        </div>

        <ErrorAlert message={error} />
        <SuccessAlert message={success} />

        <form onSubmit={handleSubmit}>
          {/* Basic info */}
          <div className="card card-pad mb-16">
            <h3 style={{ marginTop: 0 }}>Basic information</h3>
            <div className="form-row">
              <div className="form-group">
                <label>Full name</label>
                <input name="fullName" value={profile.fullName} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Phone</label>
                <input name="phone" value={profile.phone} onChange={handleChange} />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Location</label>
                <input name="location" value={profile.location} onChange={handleChange} placeholder="City, Country" />
              </div>
              <div className="form-group">
                <label>Headline</label>
                <input name="headline" value={profile.headline} onChange={handleChange} placeholder="e.g. Senior Frontend Engineer" />
              </div>
            </div>
            <div className="form-group">
              <label>Summary</label>
              <textarea name="summary" value={profile.summary} onChange={handleChange} placeholder="A brief professional summary..." />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Years of experience</label>
                <input type="number" min="0" name="experienceYears" value={profile.experienceYears} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>Current company</label>
                <input name="currentCompany" value={profile.currentCompany} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>Current role</label>
                <input name="currentRole" value={profile.currentRole} onChange={handleChange} />
              </div>
            </div>
            <div className="form-group" style={{ maxWidth: 260 }}>
              <label>Expected CTC</label>
              <input name="expectedCtc" value={profile.expectedCtc} onChange={handleChange} placeholder="e.g. 18 LPA" />
            </div>
          </div>

          {/* Skills */}
          <div className="card card-pad mb-16">
            <h3 style={{ marginTop: 0 }}>Skills</h3>
            <div className="flex gap-8 mb-16">
              <input
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addSkill(); } }}
                placeholder="e.g. React, Java, AWS"
              />
              <button type="button" className="btn btn-outline" onClick={addSkill}>Add</button>
            </div>
            <div className="chip-list">
              {profile.skills.map((skill) => (
                <span key={skill} className="chip">
                  {skill}
                  <button type="button" onClick={() => removeSkill(skill)}>&times;</button>
                </span>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="card card-pad mb-16">
            <div className="flex-between">
              <h3 style={{ margin: 0 }}>Education</h3>
              <button type="button" className="btn btn-outline btn-sm" onClick={() => addItem("education", emptyEducation)}>+ Add</button>
            </div>
            {profile.education.map((edu, i) => (
              <div className="entry-block mt-16" key={i}>
                <button type="button" className="btn btn-danger btn-sm remove-btn" onClick={() => removeItem("education", i)}>Remove</button>
                <div className="form-row">
                  <div className="form-group">
                    <label>College / University</label>
                    <input value={edu.college} onChange={(e) => updateList("education", i, "college", e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label>Degree</label>
                    <input value={edu.degree} onChange={(e) => updateList("education", i, "degree", e.target.value)} />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Field of study</label>
                    <input value={edu.fieldOfStudy} onChange={(e) => updateList("education", i, "fieldOfStudy", e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label>Start year</label>
                    <input type="number" value={edu.startYear} onChange={(e) => updateList("education", i, "startYear", e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label>End year</label>
                    <input type="number" value={edu.endYear} onChange={(e) => updateList("education", i, "endYear", e.target.value)} />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Experience */}
          <div className="card card-pad mb-16">
            <div className="flex-between">
              <h3 style={{ margin: 0 }}>Experience</h3>
              <button type="button" className="btn btn-outline btn-sm" onClick={() => addItem("experience", emptyExperience)}>+ Add</button>
            </div>
            {profile.experience.map((exp, i) => (
              <div className="entry-block mt-16" key={i}>
                <button type="button" className="btn btn-danger btn-sm remove-btn" onClick={() => removeItem("experience", i)}>Remove</button>
                <div className="form-row">
                  <div className="form-group">
                    <label>Company</label>
                    <input value={exp.company} onChange={(e) => updateList("experience", i, "company", e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label>Role</label>
                    <input value={exp.role} onChange={(e) => updateList("experience", i, "role", e.target.value)} />
                  </div>
                </div>
                <div className="form-group">
                  <label>Description</label>
                  <textarea value={exp.description} onChange={(e) => updateList("experience", i, "description", e.target.value)} />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Start year</label>
                    <input type="number" value={exp.startYear} onChange={(e) => updateList("experience", i, "startYear", e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label>End year</label>
                    <input type="number" value={exp.endYear} onChange={(e) => updateList("experience", i, "endYear", e.target.value)} />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Projects */}
          <div className="card card-pad mb-16">
            <div className="flex-between">
              <h3 style={{ margin: 0 }}>Projects</h3>
              <button type="button" className="btn btn-outline btn-sm" onClick={() => addItem("projects", emptyProject)}>+ Add</button>
            </div>
            {profile.projects.map((proj, i) => (
              <div className="entry-block mt-16" key={i}>
                <button type="button" className="btn btn-danger btn-sm remove-btn" onClick={() => removeItem("projects", i)}>Remove</button>
                <div className="form-group">
                  <label>Title</label>
                  <input value={proj.title} onChange={(e) => updateList("projects", i, "title", e.target.value)} />
                </div>
                <div className="form-group">
                  <label>Description</label>
                  <textarea value={proj.description} onChange={(e) => updateList("projects", i, "description", e.target.value)} />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Tech stack (comma separated)</label>
                    <input value={(proj.techStack || []).join(", ")} onChange={(e) => updateTechStack(i, e.target.value)} placeholder="React, Node.js, MongoDB" />
                  </div>
                  <div className="form-group">
                    <label>GitHub link</label>
                    <input value={proj.githubLink} onChange={(e) => updateList("projects", i, "githubLink", e.target.value)} placeholder="https://github.com/..." />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Certifications */}
          <div className="card card-pad mb-16">
            <div className="flex-between">
              <h3 style={{ margin: 0 }}>Certifications</h3>
              <button type="button" className="btn btn-outline btn-sm" onClick={() => addItem("certifications", emptyCertification)}>+ Add</button>
            </div>
            {profile.certifications.map((cert, i) => (
              <div className="entry-block mt-16" key={i}>
                <button type="button" className="btn btn-danger btn-sm remove-btn" onClick={() => removeItem("certifications", i)}>Remove</button>
                <div className="form-row">
                  <div className="form-group">
                    <label>Name</label>
                    <input value={cert.name} onChange={(e) => updateList("certifications", i, "name", e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label>Organization</label>
                    <input value={cert.organization} onChange={(e) => updateList("certifications", i, "organization", e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label>Year</label>
                    <input type="number" value={cert.year} onChange={(e) => updateList("certifications", i, "year", e.target.value)} />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button className="btn btn-primary" disabled={saving}>{saving ? "Saving..." : "Save profile"}</button>
        </form>
      </div>
    </div>
  );
}
