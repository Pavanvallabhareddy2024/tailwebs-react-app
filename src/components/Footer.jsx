function Footer() {
  return (
    <footer id="contact" className="site-footer">
      <div className="container footer-grid">
        <div>
          <h3>eGov Foundation</h3>
          <p>Building digital public goods for inclusive governance and measurable impact.</p>
        </div>
        <div>
          <h4>Company</h4>
          <ul>
            <li>
              <a href="#">About</a>
            </li>
            <li>
              <a href="#">Careers</a>
            </li>
            <li>
              <a href="#">Contact</a>
            </li>
          </ul>
        </div>
        <div>
          <h4>Resources</h4>
          <ul>
            <li>
              <a href="#">Blog</a>
            </li>
            <li>
              <a href="#">Whitepapers</a>
            </li>
            <li>
              <a href="#">Case Studies</a>
            </li>
          </ul>
        </div>
        <div>
          <h4>Subscribe</h4>
          <form
            className="subscribe-form"
            onSubmit={(e) => {
              e.preventDefault();
              e.currentTarget.reset();
            }}
          >
            <label className="sr-only" htmlFor="email">
              Email address
            </label>
            <input id="email" type="email" required placeholder="Email address" />
            <button type="submit">Join</button>
          </form>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
