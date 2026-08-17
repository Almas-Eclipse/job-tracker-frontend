import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import jobService from "../services/job.service";
import JobCard from "../components/JobCard";

const statusColor = (status) => {
  const colors = {
    Applied: "#378ADD",
    Interview: "#BA7517",
    Offer: "#3B6D11",
    Rejected: "#A32D2D",
  };
  return colors[status] || "#888";
};

function DashboardPage() {
  const [jobs, setJobs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("Applied");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");

  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }
    fetchJobs();
  }, [user]);

  const fetchJobs = () => {
    jobService
      .getAllJobs()
      .then((res) => {
        setJobs(res.data);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setIsLoading(false);
      });
  };

  const handleAddJob = (e) => {
    e.preventDefault();
    setError("");

    jobService
      .createJob({ company, role, status, notes })
      .then(() => {
        setCompany("");
        setRole("");
        setStatus("Applied");
        setNotes("");
        setShowForm(false);
        fetchJobs();
      })
      .catch((err) => {
        setError(err.response?.data?.message || "Something went wrong");
      });
  };

  const handleDelete = (id) => {
    jobService.deleteJob(id).then(() => fetchJobs());
  };

  if (isLoading) return <p className="loading">Loading...</p>;

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1 className="dashboard-title">My Applications 💼</h1>
        <button onClick={() => setShowForm(!showForm)} className="add-btn">
          {showForm ? "Cancel" : "+ Add Job"}
        </button>
      </div>

      {showForm && (
        <div className="form-card">
          <h3>Add New Application</h3>
          {error && <p className="error-msg">{error}</p>}
          <form onSubmit={handleAddJob}>
            <div className="form-grid">
              <div className="form-field">
                <label>Company</label>
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="e.g. ORTEC"
                  required
                />
              </div>
              <div className="form-field">
                <label>Role</label>
                <input
                  type="text"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  placeholder="e.g. Executive Assistant"
                  required
                />
              </div>
              <div className="form-field">
                <label>Status</label>
                <select value={status} onChange={(e) => setStatus(e.target.value)}>
                  <option>Applied</option>
                  <option>Interview</option>
                  <option>Offer</option>
                  <option>Rejected</option>
                </select>
              </div>
              <div className="form-field">
                <label>Notes</label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Any notes..."
                />
              </div>
            </div>
            <button type="submit" className="submit-btn">
              Save Application
            </button>
          </form>
        </div>
      )}

      <div className="stats-row">
        {["Applied", "Interview", "Offer", "Rejected"].map((s) => (
          <div
            key={s}
            className="stat-card"
            style={{ borderColor: statusColor(s) }}
          >
            <p className="stat-number">{jobs.filter((j) => j.status === s).length}</p>
            <p className="stat-label">{s}</p>
          </div>
        ))}
      </div>

      {jobs.length === 0 ? (
        <div className="empty-state">
          <p>No applications yet!</p>
          <p>Click "+ Add Job" to get started</p>
        </div>
      ) : (
        <div className="jobs-list">
          {jobs.map((job) => (
            <JobCard key={job._id} job={job} onDelete={handleDelete} />
          ))}
        </div>
      )}
    </div>
  );
}

export default DashboardPage;