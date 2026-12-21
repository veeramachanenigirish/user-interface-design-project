import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { LogOut, Map, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

export function Navbar() {
  const { user, logout, setAuthModalOpen } = useAuth();

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand">
          <img
            src="/dreammap-logo.jpg"
            alt="DreamMap"
            style={{ height: 40, width: 'auto', borderRadius: 8, objectFit: 'contain' }}
          />
        </Link>

        <nav className="nav-links" aria-label="Primary Navigation">
          <NavLink to="/" end className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            Home
          </NavLink>
          <NavLink to="/explore" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            Explore
          </NavLink>
          <NavLink to="/spiritual-india" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            Spiritual India
          </NavLink>
          <NavLink to="/mumbai" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            Mumbai
          </NavLink>
          <NavLink to="/char-dham" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            Char Dham
          </NavLink>
          <NavLink to="/international" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            International
          </NavLink>
          <NavLink to="/bucket-list" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            Bucket List
          </NavLink>
          <NavLink to="/trip-planner" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            Trip Planner
          </NavLink>
        </nav>

        <div className="nav-actions">
          {user ? (
            <>
              <Link to="/profile" className="btn btn-outline btn-sm">
                {user.avatarUrl ? (
                  <img
                    src={user.avatarUrl}
                    alt={user.name}
                    style={{ width: 18, height: 18, borderRadius: '50%', objectFit: 'cover' }}
                  />
                ) : (
                  <User size={15} />
                )}
                <span>{user.name.split(' ')[0]}</span>
              </Link>
              <button type="button" onClick={logout} className="btn btn-ghost btn-sm" title="Sign out">
                <LogOut size={15} />
              </button>
            </>
          ) : (
            <button type="button" onClick={() => setAuthModalOpen(true)} className="btn btn-primary btn-sm">
              <Map size={15} />
              <span>Sign In</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
