import api from "./axios";

// ---------- Auth ----------
export const registerUser = (data) => api.post("/auth/register", data);
export const loginUser = (data) => api.post("/auth/login", data);

// ---------- Jobs ----------
export const getAllJobs = () => api.get("/jobs");
export const getJobById = (id) => api.get(`/jobs/${id}`);
export const createJob = (data) => api.post("/jobs", data);
export const getMyJobs = () => api.get("/jobs/my");

// ---------- Candidate ----------
export const saveCandidateProfile = (data) => api.post("/candidate/profile", data);
export const getCandidateProfile = () => api.get("/candidate/profile");
export const applyForJob = (data) => api.post("/candidate/apply", data);
export const getMyApplications = () => api.get("/candidate/applications");

// ---------- Recruiter ----------
export const getRecruiterDashboard = () => api.get("/recruiter/dashboard");
export const getApplicationsForJob = (jobId) => api.get(`/recruiter/jobs/${jobId}/applications`);
export const getApplicationDetail = (applicationId) => api.get(`/recruiter/applications/${applicationId}`);
export const updateApplicationStatus = (applicationId, status) =>
  api.patch(`/recruiter/applications/${applicationId}/status?status=${status}`);
