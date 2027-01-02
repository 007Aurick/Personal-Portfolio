import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { RESUME_PDF, SITE_ABOUT } from '../../data/siteContent';
import ThemeSwitch from './ThemeSwitch';
import './SiteLayout.css';

export default function SiteLayout({ children, home = false }) {
  // The homepage has no other heading, so the name doubles as its h1.
  const Brand = home ? 'h1' : 'div';

  return (
    <div className={`site-shell${home ? ' site-shell--home' : ''}`}>
      <header className="site-header">
        <Brand className="site-brand">
          <Link to="/">{SITE_ABOUT.name}</Link>
        </Brand>
        <nav className="site-nav" aria-label="Primary">
          <ThemeSwitch />
          <NavLink
            to="/projects"
            end
            className={({ isActive }) =>
              `site-nav-link${isActive ? ' is-active' : ''}`
            }
          >
            Projects
          </NavLink>
          <NavLink
            to="/writing"
            className={({ isActive }) =>
              `site-nav-link${isActive ? ' is-active' : ''}`
            }
          >
            Writing
          </NavLink>
          <a
            href={RESUME_PDF}
            className="site-nav-link site-nav-link--accent"
            target="_blank"
            rel="noopener noreferrer"
          >
            Resume
            <span className="site-resume-arrow" aria-hidden="true">
              ↗
            </span>
          </a>
        </nav>
      </header>
      <main className="site-main">{children}</main>
    </div>
  );
}
