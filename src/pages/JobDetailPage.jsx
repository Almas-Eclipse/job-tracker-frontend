import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import jobService from "../services/job.service";
import noteService from "../services/note.service";

function JobDetailPage() {
  const [job, setJob] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("");
  const [notes, setNotes] = useState("");
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");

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
    noteService.getNotes(id).then((res) => setComments(res.data));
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

  const handleAddComment = (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    noteService.addNote(id, newComment).then((res) => {
      setComments([res.data, ...comments]);
      setNewComment("");
    });
  };

  const handleDeleteComment = (noteId) => {
    noteService.deleteNote(noteId).then(() => {
      setComments(comments.filter((c) => c._id !== noteId));
    });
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

            <div className="comments-section">
              <p className="detail-label">Comments</p>

              <form onSubmit={handleAddComment} className="comment-form">
                <textarea
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="Add a comment..."
                  rows={2}
                />
                <button type="submit" className="edit-btn">Add</button>
              </form>

              {comments.length === 0 && <p>No comments yet</p>}

              {comments.map((c) => (
                <div key={c._id} className="comment-item">
                  <p>{c.content}</p>
                  <div className="comment-meta">
                    <span>{new Date(c.createdAt).toLocaleString()}</span>
                    <button
                      onClick={() => handleDeleteComment(c._id)}
                      className="delete-btn"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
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
