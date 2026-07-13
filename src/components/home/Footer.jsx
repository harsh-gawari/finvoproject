
import './foot.css';
function Footer() {
  return (
    <div>
      <footer>
        <div className="footer-container">

          <div className="footer-box">
            <h2>Info</h2>
            <ul>
              <li><a href="#">Formats</a></li>
              <li><a href="#">Compression</a></li>
              <li><a href="#">Pricing</a></li>
              <li><a href="#">FAQ</a></li>
              <li><a href="#">Status</a></li>
              <li><a href="#">Policy</a></li>
            </ul>
          </div>

          <div className="footer-box">
            <h2>Getting Started</h2>
            <ul>
              <li><a href="#">Introduction</a></li>
              <li><a href="#">Themes</a></li>
              <li><a href="#">Documentation</a></li>
              <li><a href="#">Usages</a></li>
              <li><a href="#">Elements</a></li>
              <li><a href="#">Global</a></li>
            </ul>
          </div>


          <div className="footer-box">
            <h2>Resources</h2>
            <ul>
              <li><a href="#">API</a></li>
              <li><a href="#">Form Validation</a></li>
              <li><a href="#">Accessibility</a></li>
              <li><a href="#">Marketplace</a></li>
              <li><a href="#">Visibility</a></li>
              <li><a href="#">Community</a></li>
            </ul>
          </div>


          <div className="newsletter">
            <h2>Newsletter</h2>

            <p>
              Subscribe to our newsletter for a weekly dose
              of news, updates, helpful tips, and exclusive offers.
            </p>

            <div className="subscribe-box">
              <input type="email" placeholder="Your email" />
              <button>SUBSCRIBE</button>
            </div>

            <div className="social-icons">
              <a href="#"><i className="fa-brands fa-facebook-f"></i></a>
              <a href="#"><i className="fa-brands fa-github"></i></a>
              <a href="#"><i className="fa-brands fa-linkedin"></i></a>
              <a href="#"><i className="fa-brands fa-twitter"></i></a>
            </div>
          </div>

        </div>
      </footer>
    </div>
  );
}

export default Footer;