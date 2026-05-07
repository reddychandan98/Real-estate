import { useState, useEffect } from 'react';
import './Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <a href="#" className="navbar__logo">
        <span className="navbar__logo-mark">M</span>
        <span className="navbar__logo-text">AISON</span>
      </a>

      <ul className={`navbar__links ${menuOpen ? 'navbar__links--open' : ''}`}>
        {['Properties', 'About', 'Services', 'Journal'].map((item) => (
          <li key={item}>
            <a href={`#${item.toLowerCase()}`} className="navbar__link" onClick={() => setMenuOpen(false)}>
              {item}
            </a>
          </li>
        ))}
        <li>
          <a href="#contact" className="navbar__cta" onClick={() => setMenuOpen(false)}>
            Inquire
          </a>
        </li>
      </ul>

      <button className="navbar__hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
        <span className={menuOpen ? 'open' : ''} />
        <span className={menuOpen ? 'open' : ''} />
        <span className={menuOpen ? 'open' : ''} />
      </button>
    </nav>
  );
};

export default Navbar;
