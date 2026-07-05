import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Search, X, MapPin, Train, Leaf, Briefcase,
  Info, Newspaper, ChevronDown, Building2,
  ShieldCheck, FileText, Eye, HelpCircle, Ticket,
  Menu
} from 'lucide-react';
import SearchOverlay from './SearchOverlay/SearchOverlay';
import kmrlLogo from '../assets/kmrl_logo.svg';
import './Navigation.css';

const NAV_LINKS = [
  { to: '/ticketing', label: 'Plan Journey', Icon: Ticket },
  { to: '/stations', label: 'Stations', Icon: MapPin },
  { to: '/about', label: 'About', Icon: Info },
  { to: '/sustainability', label: 'Sustainability', Icon: Leaf },
  { to: '/careers', label: 'Careers', Icon: Briefcase },
  { to: '/business', label: 'Business', Icon: Building2 },
];

const TRANSPARENCY_LINKS = [
  { to: '/rti', label: 'RTI', Icon: FileText },
  { to: '/tenders', label: 'Tenders', Icon: ShieldCheck },
  { to: '/vigilance', label: 'Vigilance', Icon: Eye },
];

export default function Navigation() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [lang, setLang] = useState(localStorage.getItem('kmrl-lang') || 'EN');
  const location = useLocation();

  const toggleLang = () => {
    const next = lang === 'EN' ? 'ML' : 'EN';
    setLang(next);
    localStorage.setItem('kmrl-lang', next);
    window.dispatchEvent(new CustomEvent('kmrl-lang-change', { detail: next }));
  };

  useEffect(() => { setIsMobileOpen(false); }, [location.pathname]);

  const isActive = (to) => location.pathname === to || (to !== '/' && location.pathname.startsWith(`${to}/`));

  return (
    <>
      <header className="top-nav" aria-label="Main navigation">
        <div className="top-nav-inner">
          <Link to="/" className="nav-logo">
            <img src={kmrlLogo} alt="KMRL Logo" className="official-logo" />
            <span className="logo-text">Kochi Metro</span>
          </Link>

          <nav className="desktop-nav">
            {NAV_LINKS.map(link => (
              <Link key={link.to} to={link.to} className={`nav-link ${isActive(link.to) ? 'active' : ''}`}>
                {link.label}
              </Link>
            ))}
            <div className="nav-dropdown">
              <button className="nav-link dropdown-toggle">
                Transparency <ChevronDown size={14} strokeWidth={2.5} />
              </button>
              <div className="dropdown-menu">
                {TRANSPARENCY_LINKS.map(link => (
                  <Link key={link.to} to={link.to} className="dropdown-item">
                    <link.Icon size={14} /> {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </nav>

          <div className="nav-actions">
            <button className="icon-btn" onClick={() => setIsSearchOpen(true)} aria-label="Search">
              <Search size={18} strokeWidth={2.5} />
            </button>
            <button className="lang-btn" onClick={toggleLang}>
              {lang}
            </button>
            <a href="https://kochimetro.org" target="_blank" rel="noopener noreferrer" className="buy-ticket-btn">
              Buy Ticket
            </a>
            <button className="mobile-toggle" onClick={() => setIsMobileOpen(!isMobileOpen)}>
              {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE NAV OVERLAY */}
      <div className={`mobile-nav-overlay ${isMobileOpen ? 'open' : ''}`}>
        <div className="mobile-nav-content">
          {NAV_LINKS.map(link => (
            <Link key={link.to} to={link.to} className={`mobile-link ${isActive(link.to) ? 'active' : ''}`}>
              <link.Icon size={18} /> {link.label}
            </Link>
          ))}
          <div className="mobile-divider" />
          {TRANSPARENCY_LINKS.map(link => (
            <Link key={link.to} to={link.to} className={`mobile-link ${isActive(link.to) ? 'active' : ''}`}>
              <link.Icon size={18} /> {link.label}
            </Link>
          ))}
        </div>
      </div>

      <SearchOverlay isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
}
