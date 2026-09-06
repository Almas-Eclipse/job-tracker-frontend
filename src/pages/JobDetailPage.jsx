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
              <p className="detail-label">Comments    </div>
  );
}

export default JobDetailPage;
