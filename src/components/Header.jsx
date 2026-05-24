function Header() {
  return (
    <header className="header">
      <div className="logo">JobPortal</div>

      <nav>
        <ul>
          <li>Home</li>
          <li>Jobs</li>
          <li>Companies</li>
          <li>About</li>
        </ul>
      </nav>

      <button className="login-btn">Login</button>
    </header>
  )
}

export default Header