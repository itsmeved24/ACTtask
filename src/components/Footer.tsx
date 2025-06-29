export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="container">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="footer-logo-section">
              <img src="/assets/act-logo.png" alt="ACT Logo" className="footer-logo" />
              <div>
                <h3 className="footer-brand-name">ACT</h3>
                <p className="footer-brand-tagline">Avyukt Core Technology</p>
              </div>
            </div>
            <p className="footer-description">
              Transforming businesses through innovative software solutions and cutting-edge technology expertise.
            </p>
          </div>
          <div>
            <h4 className="footer-section-title">Services</h4>
            <ul className="footer-links">
              <li className="footer-link">Custom Software Development</li>
              <li className="footer-link">eCommerce Solutions</li>
              <li className="footer-link">Online Store Setup</li>
              <li className="footer-link">Web Applications</li>
            </ul>
          </div>
          <div>
            <h4 className="footer-section-title">Company</h4>
            <ul className="footer-links">
              <li className="footer-link">About Us</li>
              <li className="footer-link">Our Team</li>
              <li className="footer-link">Careers</li>
              <li className="footer-link">Blog</li>
            </ul>
          </div>
          <div>
            <h4 className="footer-section-title">Support</h4>
            <ul className="footer-links">
              <li className="footer-link">Help Center</li>
              <li className="footer-link">Documentation</li>
              <li className="footer-link">Contact Support</li>
              <li className="footer-link">Privacy Policy</li>
            </ul>
          </div>
        </div>
        <div className="footer-copyright">
          <p>&copy; {new Date().getFullYear()} Avyukt Core Technology (ACT). All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
