import React, { useState } from 'react';
import { Outlet, Link, NavLink } from 'react-router-dom';
import DemoBanner from '../common/DemoBanner';
import BrandLogo from '../common/BrandLogo';
import { LogIn, UserPlus, Menu, X, ShieldCheck } from 'lucide-react';

const PublicLayout = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <div className="public-shell">
      <DemoBanner />
      <header className="public-header">
        <div className="container header-container">
          <Link to="/" className="public-brand" onClick={closeMenu}>
            <BrandLogo size={40} className="navbar-logo" />
            <div className="brand-titles">
              <span className="brand-name">FinCore</span>
              <span className="brand-sub">BANKING &amp; TRANSACTIONS</span>
            </div>
          </Link>

          <nav className="public-nav" aria-label="Primary Public Navigation">
            <NavLink
              to="/"
              end
              className={({ isActive }) => `public-nav-link ${isActive ? 'active' : ''}`}
            >
              Home
            </NavLink>
            <NavLink
              to="/about"
              className={({ isActive }) => `public-nav-link ${isActive ? 'active' : ''}`}
            >
              Architecture
            </NavLink>
            <NavLink
              to="/demo-info"
              className={({ isActive }) => `public-nav-link ${isActive ? 'active' : ''}`}
            >
              Demo Sandbox
            </NavLink>
          </nav>

          <div className="public-actions">
            <Link to="/login" className="btn btn-outline-primary btn-sm">
              <LogIn size={15} /> Sign In
            </Link>
            <Link to="/register" className="btn btn-primary btn-sm">
              <UserPlus size={15} /> Open Virtual Account
            </Link>
          </div>

          <button
            type="button"
            className="public-mobile-toggle"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="public-mobile-drawer">
            <div className="container public-mobile-drawer-inner">
              <NavLink
                to="/"
                end
                className={({ isActive }) => `public-mobile-link ${isActive ? 'active' : ''}`}
                onClick={closeMenu}
              >
                Home
              </NavLink>
              <NavLink
                to="/about"
                className={({ isActive }) => `public-mobile-link ${isActive ? 'active' : ''}`}
                onClick={closeMenu}
              >
                Architecture
              </NavLink>
              <NavLink
                to="/demo-info"
                className={({ isActive }) => `public-mobile-link ${isActive ? 'active' : ''}`}
                onClick={closeMenu}
              >
                Demo Sandbox &amp; Credentials
              </NavLink>
              <div className="public-mobile-actions">
                <Link to="/login" className="btn btn-outline-primary btn-block" onClick={closeMenu}>
                  <LogIn size={16} /> Sign In
                </Link>
                <Link to="/register" className="btn btn-primary btn-block" onClick={closeMenu}>
                  <UserPlus size={16} /> Open Virtual Account
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      <main className="public-main">
        <Outlet />
      </main>

      <footer className="public-footer">
        <div className="container footer-grid">
          <div className="footer-col">
            <div className="footer-logo">
              <BrandLogo size={34} />
              <div className="footer-brand-stack">
                <strong>FinCore</strong>
                <span>Banking Smarter. Transacting Simpler.</span>
              </div>
            </div>
            <p className="footer-desc">
              A high-performance simulated core banking &amp; transaction management platform demonstrating Java 21, Spring Boot 3, MySQL 8 normalized schemas, pessimistic locking, and immutable double-entry ledgering.
            </p>
          </div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/login">Sign In to Online Banking</Link></li>
              <li><Link to="/register">Create Virtual Account</Link></li>
              <li><Link to="/demo-info">Demo User Credentials</Link></li>
              <li><Link to="/about">System Architecture</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Core Engineering</h4>
            <ul>
              <li>ACID Financial Transactions</li>
              <li>Pessimistic Locking &amp; Deadlock Safety</li>
              <li>Idempotent API Processing</li>
              <li>Immutable Double-Entry Ledger</li>
            </ul>
          </div>

          <div className="footer-col disclaimer-col">
            <h4>Strict Legal Disclaimer</h4>
            <p>
              <ShieldCheck size={14} style={{ display: 'inline', verticalAlign: '-2px', marginRight: '5px', color: '#14B8A6' }} />
              FinCore is built strictly for educational, research, and portfolio demonstration purposes. All balances, accounts, names, numbers, and fund movements are entirely synthetic and virtual.
            </p>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="container">
            <p>&copy; {new Date().getFullYear()} FinCore Banking &amp; Transaction Management System. Educational Portfolio Platform — Virtual Money Only.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default PublicLayout;
