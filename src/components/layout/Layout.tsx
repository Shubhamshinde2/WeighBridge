import React, { useState, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Menu } from 'lucide-react';
import Sidebar from './Sidebar';
import './Layout.css';

const Layout: React.FC = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const checkScreenSize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      if (mobile) {
        setSidebarCollapsed(false); // Reset collapsed state on mobile
      }
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    if (isMobile && mobileMenuOpen) {
      setMobileMenuOpen(false);
    }
  }, [location.pathname]);

  const toggleSidebar = () => {
    if (isMobile) {
      setMobileMenuOpen(!mobileMenuOpen);
    } else {
      setSidebarCollapsed(!sidebarCollapsed);
    }
  };

  const getPageTitle = () => {
    const pathMap: { [key: string]: string } = {
      '/dashboard': 'Dashboard',
      '/weighing': 'Weighing Operations',
      '/vehicles': 'Vehicle Management',
      '/reports': 'Reports',
      '/history': 'Transaction History',
      '/documents': 'Documents',
      '/users': 'User Management',
      '/settings': 'System Settings',
    };
    return pathMap[location.pathname] || 'WeighBridge';
  };

  return (
    <div className="layout">
      <Sidebar 
        isCollapsed={sidebarCollapsed} 
        onToggle={toggleSidebar}
        isMobile={isMobile}
        mobileMenuOpen={mobileMenuOpen}
      />
      <main className={`main-content ${sidebarCollapsed && !isMobile ? 'sidebar-collapsed' : ''} ${isMobile ? 'mobile' : ''}`}>
        {/* Mobile header */}
        {isMobile && (
          <div className="mobile-header">
            <h1 className="mobile-title">{getPageTitle()}</h1>
            <button 
              className="mobile-menu-button"
              onClick={toggleSidebar}
              aria-label="Toggle menu"
            >
              <Menu size={24} />
            </button>
          </div>
        )}
        <div className="content-wrapper">
          <Outlet />
        </div>
      </main>
      {/* Mobile overlay */}
      {isMobile && mobileMenuOpen && (
        <div 
          className="mobile-overlay" 
          onClick={() => setMobileMenuOpen(false)}
        />
      )}
    </div>
  );
};

export default Layout;
