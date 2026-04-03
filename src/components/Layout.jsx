import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, TrendingUp, Folder, FileText, Shield, Activity, Settings, Bell, Search } from 'lucide-react';
import './Layout.css';

const Layout = ({ children }) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  return (
    <div className="layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="logo-container">
          <Shield className="logo-icon" size={28} />
          <div className="logo-text">
            <span>CARBON</span>
            <span className="logo-text-bold">SENTINEL</span>
          </div>
        </div>
        
        <nav className="nav-menu">
          <NavLink to="/dashboard" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <LayoutDashboard size={20} />
            <span>Dashboard</span>
          </NavLink>
          <NavLink to="/market" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <TrendingUp size={20} />
            <span>Market</span>
          </NavLink>
          <NavLink to="/portfolio" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <Folder size={20} />
            <span>Portfolio</span>
          </NavLink>
          <NavLink to="/reporting" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <FileText size={20} />
            <span>Reporting</span>
          </NavLink>
          <NavLink to="/risk" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <Activity size={20} />
            <span>Risk Analysis</span>
          </NavLink>
        </nav>
        
        <div className="sidebar-bottom">
          <NavLink to="/settings" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <Settings size={20} />
            <span>Settings</span>
          </NavLink>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="main-wrapper">
        <header className="topbar">
          <div className="topbar-left">
            <h1 className="page-title">Platform View</h1>
          </div>
          <div className="topbar-right">
            <div className="search-container">
              <Search size={16} className="search-icon" />
              <input type="text" placeholder="Search..." className="search-input" />
            </div>
            
            <div className="relative">
              <button 
                className="icon-btn" 
                onClick={() => { setShowNotifications(!showNotifications); setShowProfile(false); }}
              >
                <Bell size={20} />
                <span className="notification-dot"></span>
              </button>
              {showNotifications && (
                <div className="dropdown-menu notifications-dropdown">
                  <h4 className="dropdown-title">Recent Alerts</h4>
                  <div className="dropdown-list">
                    <div className="dropdown-item">🟢 New offset issued (+10,000 tCO₂e)</div>
                    <div className="dropdown-item">🔴 Anomalous login prevented</div>
                    <div className="dropdown-item">📄 Q1 Report ready for download</div>
                  </div>
                </div>
              )}
            </div>

            <div className="relative">
              <div 
                className="user-profile" 
                onClick={() => { setShowProfile(!showProfile); setShowNotifications(false); }}
              >
                <div className="avatar">SC</div>
                <span className="user-name">Sarah Chen (Global Corp.)</span>
              </div>
              {showProfile && (
                <div className="dropdown-menu profile-dropdown">
                  <h4 className="dropdown-title">Account Options</h4>
                  <div className="dropdown-list">
                    <div className="dropdown-item">My Profile Settings</div>
                    <div className="dropdown-item">Generate API Token</div>
                    <div className="dropdown-item text-red">Secure Logout</div>
                  </div>
                </div>
              )}
            </div>
            
          </div>
        </header>
        
        <main className="content" onClick={() => { setShowNotifications(false); setShowProfile(false); }}>
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;
