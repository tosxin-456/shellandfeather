import { Link } from "react-router-dom";
import { COMPANY } from "../data";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <img src="/images/logo.jpg" alt="Shell & Feathers logo" width="120" height="182" />
          <p className="footer-tagline">Quality Feed. Quality Eggs.<br />Everyday Excellence.</p>
          <p className="footer-slogan">{COMPANY.legal} &middot; CAC RC {COMPANY.rc}</p>
        </div>

        <div className="footer-col">
          <h4>Explore</h4>
          <Link to="/about">About us</Link>
          <Link to="/products">Products</Link>
          <Link to="/services">Services</Link>
          <Link to="/gallery">Gallery</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footer-col">
          <h4>Products</h4>
          <Link to="/products">Starter feed</Link>
          <Link to="/products">Grower feed</Link>
          <Link to="/products">Layer feed</Link>
          <Link to="/products">Broiler feed</Link>
          <Link to="/products">Fresh eggs</Link>
        </div>

        <div className="footer-col">
          <h4>Contact</h4>
          <a href={`tel:${COMPANY.phones[0].tel}`}>{COMPANY.phones[0].display}</a>
          <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
          <a href={COMPANY.whatsapp[0].link} target="_blank" rel="noopener">WhatsApp us</a>
          <span className="footer-addr">Zawan Anguldi, Jos South, Plateau State</span>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>&copy; {year} {COMPANY.legal}. All rights reserved.</p>
        <p className="footer-est">Established {COMPANY.established} &middot; Jos, Plateau State, Nigeria</p>
      </div>
    </footer>
  );
}
