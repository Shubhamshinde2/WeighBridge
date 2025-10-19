import React from 'react';
import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { 
  Scale, 
  Truck, 
  BarChart3, 
  Users, 
  Settings, 
  FileText, 
  History,
  Home,
  LogOut,
  Shield,
  Moon,
  Sun,
  Monitor,
  ChevronDown,
  Palette,
  Key,
  User,
  Bell,
  HelpCircle
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import type { Theme } from '../../context/ThemeContext';
import './Sidebar.css';

interface SidebarProps {
  isCollapsed: boolean;
  onToggle: () => void;
  isMobile?: boolean;
  mobileMenuOpen?: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ 
  isCollapsed, 
  onToggle, 
  isMobile = false, 
  mobileMenuOpen = false 
}) => {
  const { user, logout } = useAuth();
  const { theme, setTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();
  const [showThemeDropdown, setShowThemeDropdown] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showUserActions, setShowUserActions] = useState(false);

  const themeOptions = [
    { value: 'light' as const, label: 'Light', icon: Sun },
    { value: 'dark' as const, label: 'Dark', icon: Moon },
    { value: 'auto' as const, label: 'System', icon: Monitor },
  ];

  const currentThemeOption = themeOptions.find(option => option.value === theme) || themeOptions[0];

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home, path: '/dashboard' },
    { id: 'weighing', label: 'Weighing Operations', icon: Scale, path: '/weighing' },
    { id: 'vehicles', label: 'Vehicle Management', icon: Truck, path: '/vehicles' },
    { id: 'reports', label: 'Reports', icon: BarChart3, path: '/reports' },
    { id: 'history', label: 'Transaction History', icon: History, path: '/history' },
    { id: 'documents', label: 'Documents', icon: FileText, path: '/documents' },
    ...(user?.role === 'admin' ? [
      { id: 'users', label: 'User Management', icon: Users, path: '/users' },
      { id: 'settings', label: 'System Settings', icon: Settings, path: '/settings' },
    ] : []),
  ];

  const handleNavigation = (path: string) => {
    navigate(path);
  };

  const handleLogout = () => {
    logout();
  };

  const handleChangePassword = () => {
    // Navigate to change password page or open modal
    navigate('/change-password');
  };

  const handleProfile = () => {
    // Navigate to user profile page
    navigate('/profile');
  };

  const handleNotifications = () => {
    // Navigate to notifications page
    navigate('/notifications');
  };

  const handleHelp = () => {
    // Navigate to help page
    navigate('/help');
  };

  const handleThemeChange = (newTheme: 'light' | 'dark' | 'auto') => {
    setTheme(newTheme);
    setShowThemeDropdown(false);
  };

  // Close dropdowns when clicking outside
  const handleUserMenuClick = (e: React.MouseEvent<HTMLElement>) => {
    e.stopPropagation();
    setShowUserMenu(!showUserMenu);
  };

  const handleMenuItemClick = (handler: () => void) => {
    handler();
    setShowUserMenu(false);
  };

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      
      // Check if click is outside theme dropdown
      if (showThemeDropdown && !target.closest('.theme-dropdown')) {
        setShowThemeDropdown(false);
      }
      
      // Check if click is outside user menu
      if (showUserMenu && !target.closest('.user-info') && !target.closest('.collapsed-actions')) {
        setShowUserMenu(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showUserMenu, showThemeDropdown]);

  // Theme toggle logic for collapsed sidebar
  const themeOrder: Theme[] = ['light', 'dark', 'auto'];
  const nextTheme = () => {
    const currentIdx = themeOrder.indexOf(theme);
    setTheme(themeOrder[(currentIdx + 1) % themeOrder.length]);
  };

  return (
    <div className={`sidebar ${isCollapsed ? 'collapsed' : ''} ${isMobile && mobileMenuOpen ? 'open' : ''}`}>
      <div className="sidebar-header">
        <div className="logo-container">
          <Scale className="logo-icon" />
          {(!isCollapsed || isMobile) && (
            <div className="logo-text">
              <h2>WeighBridge</h2>
              <span>Management</span>
            </div>
          )}
        </div>
        <button 
          className="sidebar-toggle"
          onClick={onToggle}
          title={isCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
        >
          <div className="hamburger">
            <span></span>
            <span></span>
            <span></span>
          </div>
        </button>
      </div>

      <div className="sidebar-content">
        <nav className="sidebar-nav">
          <ul className="nav-list">
            {menuItems.map((item) => {
              const IconComponent = item.icon;
              const isActive = location.pathname === item.path;
              
              return (
                <li key={item.id} className="nav-item">
                  <button
                    className={`nav-link ${isActive ? 'active' : ''}`}
                    onClick={() => handleNavigation(item.path)}
                    title={isCollapsed && !isMobile ? item.label : ''}
                  >
                    <IconComponent className="nav-icon" size={20} />
                    {(!isCollapsed || isMobile) && <span className="nav-label">{item.label}</span>}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="sidebar-footer">
          {/* Theme Selector */}
          {(!isCollapsed || isMobile) && (
            <div className="theme-selector">
              <div className="theme-dropdown">
                <button
                  className="theme-toggle"
                  onClick={() => setShowThemeDropdown(!showThemeDropdown)}
                  title="Change Theme"
                >
                  <Palette className="theme-icon" size={16} />
                  <span>Theme</span>
                  <ChevronDown 
                    className={`dropdown-arrow ${showThemeDropdown ? 'rotated' : ''}`} 
                    size={16} 
                  />
                </button>
                
                {showThemeDropdown && (
                  <div className="theme-dropdown-menu">
                    {themeOptions.map((option) => {
                      const IconComponent = option.icon;
                      return (
                        <button
                          key={option.value}
                          className={`theme-option ${theme === option.value ? 'active' : ''}`}
                          onClick={() => handleThemeChange(option.value)}
                        >
                          <IconComponent size={16} />
                          <span>{option.label}</span>
                          {theme === option.value && <div className="active-indicator" />}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          )}

          <div className="user-info">
            {(!isCollapsed || isMobile) && (
              <div 
                className="user-details"
                onClick={handleUserMenuClick}
              >
                <div className="user-avatar">
                  <Shield size={20} />
                </div>
                <div className="user-text">
                  <div className="user-name">{user?.fullName}</div>
                  <div className="user-role">{user?.role}</div>
                </div>
                <ChevronDown 
                  className={`user-menu-arrow ${showUserMenu ? 'rotated' : ''}`} 
                  size={16} 
                />
              </div>
            )}
            
            {/* User dropdown menu */}
            {showUserMenu && (!isCollapsed || isMobile) && (
              <div className="user-dropdown-menu">
                <button
                  className="user-menu-item"
                  onClick={() => handleMenuItemClick(handleProfile)}
                >
                  <User size={16} />
                  <span>My Profile</span>
                </button>
                
                <button
                  className="user-menu-item"
                  onClick={() => handleMenuItemClick(handleChangePassword)}
                >
                  <Key size={16} />
                  <span>Change Password</span>
                </button>
                
                <button
                  className="user-menu-item"
                  onClick={() => handleMenuItemClick(handleNotifications)}
                >
                  <Bell size={16} />
                  <span>Notifications</span>
                </button>
                
                <button
                  className="user-menu-item"
                  onClick={() => handleMenuItemClick(handleHelp)}
                >
                  <HelpCircle size={16} />
                  <span>Help & Support</span>
                </button>
                
                <div className="menu-divider"></div>
                
                <button
                  className="user-menu-item logout-item"
                  onClick={() => handleMenuItemClick(handleLogout)}
                >
                  <LogOut size={16} />
                  <span>Logout</span>
                </button>
              </div>
            )}
            
            {/* Theme toggle for collapsed sidebar */}
            {isCollapsed && !isMobile && (
              <div className="collapsed-actions">
                {/* User actions stack above shield icon */}
                {showUserActions && (
                  <div className="collapsed-user-actions-stack">
                    <button className="user-action-icon" onClick={handleProfile} title="My Profile">
                      <User size={20} />
                    </button>
                    <button className="user-action-icon" onClick={handleChangePassword} title="Change Password">
                      <Key size={20} />
                    </button>
                    <button className="user-action-icon" onClick={handleNotifications} title="Notifications">
                      <Bell size={20} />
                    </button>
                    <button className="user-action-icon" onClick={handleHelp} title="Help & Support">
                      <HelpCircle size={20} />
                    </button>
                    <div className="menu-divider"></div>
                    <button className="user-action-icon logout-item" onClick={handleLogout} title="Logout">
                      <LogOut size={20} />
                    </button>
                  </div>
                )}
                <button
                  className="user-toggle collapsed"
                  onClick={() => setShowUserActions(!showUserActions)}
                  title="User Actions"
                >
                  <Shield size={20} />
                </button>
                {/* Horizontal row of icons above shield when toggled */}
                {showUserActions && (
                  <div className="collapsed-user-actions-row">
                    <button className="user-action-icon" onClick={handleNotifications} title="Notifications">
                      <Bell size={18} />
                    </button>
                    <button className="user-action-icon" onClick={handleChangePassword} title="Change Password">
                      <Key size={18} />
                    </button>
                    <button className="user-action-icon" onClick={handleProfile} title="My Profile">
                      <User size={18} />
                    </button>
                    <button className="user-action-icon" onClick={handleLogout} title="Logout">
                      <LogOut size={18} />
                    </button>
                  </div>
                )}
                <button
                  className="theme-toggle collapsed"
                  onClick={nextTheme}
                  title={`Current theme: ${currentThemeOption.label}`}
                >
                  {React.createElement(currentThemeOption.icon, { size: 18 })}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
