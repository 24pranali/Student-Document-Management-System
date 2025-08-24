// import "./Footer.css"; // Import CSS

// export default function Footer() {
//   return (
//     <footer className="footer">
//       <p>&copy; {new Date().getFullYear()} FullStackApp. All Rights Reserved.</p>
//     </footer>
//   );
// }

import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <h3>DocuGen</h3>
          <p>
            Streamlining document requests and generation for educational
            institutions and students worldwide.
          </p>
        </div>

        <div className="footer-links">
          <div>
            <h4>Platform</h4>
            <ul>
              <li><a href="#features">Features</a></li>
              <li><a href="#how-it-works">How It Works</a></li>
              <li><a href="#pricing">Pricing</a></li>
              <li><a href="#faq">FAQ</a></li>
            </ul>
          </div>
          <div>
            <h4>Support</h4>
            <ul>
              <li><a href="#help">Help Center</a></li>
              <li><a href="#contact">Contact Us</a></li>
              <li><a href="#docs">Documentation</a></li>
              <li><a href="#api">API Status</a></li>
            </ul>
          </div>
          <div>
            <h4>Legal</h4>
            <ul>
              <li><a href="#privacy">Privacy Policy</a></li>
              <li><a href="#terms">Terms of Service</a></li>
              <li><a href="#cookies">Cookie Policy</a></li>
              <li><a href="#gdpr">GDPR</a></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} DocuGen. All rights reserved.</p>
      </div>
    </footer>
  );
}
