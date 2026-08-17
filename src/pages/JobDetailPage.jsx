import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import jobService from "../services/job.service";

function JobDetailPage() {
  const [job, setJob] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("");
  const [notes, setNotes] = useState("");

  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    jobService.getJob(id).then((res) => {
      setJob(res.data);
      setCompany(res.data.company);
      setRole(res.data.role);
      setStatus(res.data.status);
      setNotes(res.data.notes || "");
    });
  }, [id]);

  const handleUpdate = (e) => {
    e.preventDefault();
    jobService
      .updateJob(id, { company, role, status, notes })
      .then((res) => {
        setJob(res.data);
        setIsEditing(false);
      });
  };

  const handleDelete = () => {
    jobService.deleteJob(id).then(() => navigate("/"));
  };

  if (!job) return <p className="loading">Loading...</p>;

  return (
    <div className="detail-container">
      <button onClick={() => navigate("/")} className="back-btn">
        ← Back
      </button>

      <div className="detail-card">
        {!isEditing ? (
          <>
            <div className="detail-header">
              <div>
                <h2 className="detail-company">{job.company}</h2>
                <p className="detail-role">{job.role}</p>
              </div>
              <span className={`badge badge-${job.status.toLowerCase()}`}>
                {job.status}
              </span>
            </div>

            <div className="detail-body">
              <p className="detail-label">Notes</p>
              <p className="detail-notes">{job.notes || "No notes added"}</p>

              <p className="detail-label">Date Applied</p>
              <p className="detail-date">
                {new Date(job.dateApplied).toLocaleDateString()}
              </p>
            </div>

            <div className="detail-actions">
              <button
                onClick={() => setIsEditing(true)}
                className="edit-btn"
              >
                Edit
              </button>
              <button onClick={handleDelete} className="delete-btn">
                Delete
              </button>
            </div>
          </>
        ) : (
          <form onSubmit={handleUpdate} className="edit-form">
            <h3 className="edit-title">Edit Application</h3>

            <div className="form-field">
              <label>Company</label>
              <input
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                required
              />
            </div>

            <div className="form-field">
              <label>Role</label>
              <input
                value={role}
                onChange={(e) => setRole(e.target.value)}
                required
              />
            </div>

            <div className="form-field">
              <label>Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <option>Applied</option>
                <option>Interview</option>
                <option>Offer</option>
                <option>Rejected</option>
              </select>
            </div>

            <div className="form-field">
              <label>Notes</label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={3}
              />
            </div>

            <div className="detail-actions">
              <button type="submit" className="edit-btn">Save</button>
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="cancel-btn"
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

export default JobDetailPage;