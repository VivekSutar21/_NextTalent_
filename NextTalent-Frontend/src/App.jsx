import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import JobList from "./pages/JobList";
import JobDetail from "./pages/JobDetail";
import Profile from "./pages/Profile";
import MyApplications from "./pages/MyApplications";
import RecruiterDashboard from "./pages/RecruiterDashboard";
import PostJob from "./pages/PostJob";
import JobApplications from "./pages/JobApplications";
import ApplicationDetail from "./pages/ApplicationDetail";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/jobs" element={
            <ProtectedRoute blockRole="RECRUITER" redirectTo="/recruiter/dashboard">
              <JobList />
            </ProtectedRoute>
          } />
          <Route path="/jobs/:id" element={<JobDetail />} />

          <Route path="/profile" element={
            <ProtectedRoute allowedRole="CANDIDATE"><Profile /></ProtectedRoute>
          } />
          <Route path="/my-applications" element={
            <ProtectedRoute allowedRole="CANDIDATE"><MyApplications /></ProtectedRoute>
          } />

          <Route path="/recruiter/dashboard" element={
            <ProtectedRoute allowedRole="RECRUITER"><RecruiterDashboard /></ProtectedRoute>
          } />
          <Route path="/recruiter/post-job" element={
            <ProtectedRoute allowedRole="RECRUITER"><PostJob /></ProtectedRoute>
          } />
          <Route path="/recruiter/jobs/:jobId/applications" element={
            <ProtectedRoute allowedRole="RECRUITER"><JobApplications /></ProtectedRoute>
          } />
          <Route path="/recruiter/applications/:applicationId" element={
            <ProtectedRoute allowedRole="RECRUITER"><ApplicationDetail /></ProtectedRoute>
          } />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}