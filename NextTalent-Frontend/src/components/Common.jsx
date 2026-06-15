export function Spinner() {
  return (
    <div className="flex-center" style={{ padding: "60px 0" }}>
      <div className="spinner" />
    </div>
  );
}

export function ErrorAlert({ message }) {
  if (!message) return null;
  return <div className="alert alert-error">{message}</div>;
}

export function SuccessAlert({ message }) {
  if (!message) return null;
  return <div className="alert alert-success">{message}</div>;
}

export function EmptyState({ title, subtitle }) {
  return (
    <div className="empty-state">
      <h3>{title}</h3>
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
}

export function StatusBadge({ status }) {
  const map = {
    APPLIED: "badge-blue",
    PENDING: "badge-blue",
    REVIEWED: "badge-orange",
    SHORTLISTED: "badge-green",
    INTERVIEW: "badge-orange",
    REJECTED: "badge-red",
    HIRED: "badge-green",
  };
  const cls = map[String(status).toUpperCase()] || "badge-gray";
  return <span className={`badge ${cls}`}>{status?.toLowerCase()}</span>;
}

export function extractErrorMessage(err) {
  return (
    err?.response?.data?.message ||
    err?.response?.data?.error ||
    err?.message ||
    "Something went wrong. Please try again."
  );
}
