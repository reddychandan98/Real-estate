import './Footer.css';

const Footer = () => (
  <footer className="footer">
    <div className="footer__inner">
      <div className="footer__brand">
        <span className="footer__logo-mark">M</span>
        <span className="footer__logo-text">AISON</span>
        <p className="footer__tagline">Homes of Rare Distinction</p>
      </div>

      <div className="footer__cols">
        <div className="footer__col">
          <p className="footer__col-title">Properties</p>
          {['Villas', 'Apartments', 'Penthouses', 'Bungalows', 'Commercial'].map(i => (
            <a key={i} href="#properties" className="footer__link">{i}</a>
          ))}
        </div>
        <div className="footer__col">
          <p className="footer__col-title">Company</p>
          {['About Us', 'Our Team', 'Journal', 'Careers', 'Press'].map(i => (
            <a key={i} href="#" className="footer__link">{i}</a>
          ))}
        </div>
        <div className="footer__col">
          <p className="footer__col-title">Contact</p>
          <p className="footer__text">Jubilee Hills, Hyderabad — 500033</p>
          <p className="footer__text">+91 40 1234 5678</p>
          <p className="footer__text">hello@maisonhyd.com</p>
        </div>
      </div>
    </div>

    <div className="footer__bottom">
      <p>© {new Date().getFullYear()} Maison Real Estate. All rights reserved.</p>
      <div className="footer__bottom-links">
        <a href="#">Privacy</a>
        <a href="#">Terms</a>
        <a href="#">Sitemap</a>
      </div>
    </div>
  </footer>
);

export default Footer;
