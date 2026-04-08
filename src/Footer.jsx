import { Link } from "react-router-dom";
import "./footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* CODEXA Logo / About (Full Row) */}
        <div className="footer-codexa">
          <h2 className="logo">CODEXA</h2>
          <p className="tagline">Learn. Build. Grow.</p>
          <p className="desc">
            CODEXA helps students build real-world skills, prepare for tech
            careers, and crack top company interviews. Our platform offers
            hands-on coding challenges, tutorials, and guidance from industry
            experts. Users can track progress, collaborate in study groups,
            and complete assignments simulating real projects. With CODEXA, you
            gain practical experience, confidence, and the knowledge required
            to excel in tech careers.
          </p>
        </div>

        {/* 4 Columns */}
        <div className="row">

          {/* Quick Links */}
          <div className="col footer-section">
            <h5>Quick Links</h5>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/features">Features</Link></li>
              <li><Link to="/roadmaps">Roadmaps</Link></li>
              <li><Link to="/packages">Packages</Link></li>
              <li><Link to="/companies">Companies</Link></li>
              <li><Link to="/connect">Connect</Link></li>
            </ul>
          </div>

          {/* Explore */}
          <div className="col footer-section">
            <h5>Explore</h5>
            <ul>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
              <li><Link to="/scope">Scope</Link></li>
              <li><Link to="/pricing">Pricing</Link></li>
              <li><Link to="/benefits">Benefits</Link></li>
              <li><Link to="/internship">Internship</Link></li>
              <li><Link to="/group-study">Group Study</Link></li>
              <li><Link to="/assignment">Assignment</Link></li>
              <li><Link to="/earn">How to Earn</Link></li>
              <li><Link to="/ai-tools">AI Tools</Link></li>
            </ul>
          </div>

          {/* Top Companies */}
          <div className="col footer-section">
            <h5>Top Companies</h5>
            <ul>
              <li>Infosys</li>
              <li>TCS</li>
              <li>Amazon</li>
              <li>Cognizant</li>
              <li>Capgemini</li>
            </ul>
          </div>

          {/* Hiring Process */}
          <div className="col footer-section">
            <h5>Hiring Process</h5>
            <p className="hiring">
              Aptitude → Coding → Technical → HR
            </p>
          </div>

        </div>

        {/* Bottom Description */}
        <div className="footer-bottom-desc">
          <p>
            With its intuitive interface and seamless user experience, CODEXA
            caters to both beginners and experienced learners. The platform
            simplifies complex concepts and presents actionable insights.
            Users can monitor progress, complete exercises, and gain real-world
            experience. CODEXA evolves with industry standards and emphasizes
            transparency, security, and professional guidance. Students gain
            confidence, practical knowledge, and tools needed to succeed in
            competitive tech careers. Join CODEXA and start building your
            future today.
          </p>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <p>© 2026 CODEXA. All rights reserved.</p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
