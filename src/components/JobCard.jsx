import { useNavigate } from "react-router-dom";

function JobCard({ job, onDelete }) {
  const navigate = useNavigate();

  return (
    <div className="job-card">
      <div className="job-card-left">
        <h3 className="job-company">{job.company}</h3>
        <p className="job-role">{job.role}</p>
        {job.notes && <p className="job-notes">{job.notes}</p>}
        <p className="job-date">
          Applied: {new Date(job.dateApplied).toLocaleDateString()}
        </p>
      </div>

      <div className="job-card-right">
        <span className={`badge badge-${job.status.toLowerCase()}`}>
          {job.status}
        </span>
        <div className="job-card-buttons">
          <button
            onClick={() => navigate(`/jobs/${job._id}`)}
            className="btn-secondary"
          >
            View
          </button>
          <button
            onClick={() => onDelete(job._id)}
            className="btn-danger"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default JobCard;