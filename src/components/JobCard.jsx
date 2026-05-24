function JobCard({ job }) {
  return (
    <div className="job-card">
      <h2>{job.role}</h2>

      <h3>{job.company}</h3>

      <p>📍 {job.location}</p>

      <p>💰 {job.salary}</p>

      <p>🕒 {job.type}</p>

      <button>Apply Now</button>
    </div>
  )
}

export default JobCard