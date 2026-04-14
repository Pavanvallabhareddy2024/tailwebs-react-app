function Navbar() {
  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <a href="#" className="brand">
          eGov
        </a>
        <nav aria-label="Main navigation">
          <ul className="nav-links">
            <li>
              <a href="#about">About</a>
            </li>
            <li>
              <a href="#solutions">Solutions</a>
            </li>
            <li>
              <a href="#latest">Latest</a>
            </li>
            <li>
              <a href="#supporters">Supporters</a>
            </li>
          </ul>
        </nav>
        <a className="btn-primary-solid" href="#contact">
          Contact
        </a>
      </div>
    </header>
  );
}

export default Navbar;
