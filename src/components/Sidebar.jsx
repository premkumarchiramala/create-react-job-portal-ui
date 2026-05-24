function Sidebar() {
  return (
    <div className="sidebar">
      <h2>Filters</h2>

      <div className="filter-box">
        <label>
          <input type="checkbox" />
          Remote
        </label>

        <label>
          <input type="checkbox" />
          Full Time
        </label>

        <label>
          <input type="checkbox" />
          Internship
        </label>

        <label>
          <input type="checkbox" />
          Part Time
        </label>
      </div>
    </div>
  )
}

export default Sidebar