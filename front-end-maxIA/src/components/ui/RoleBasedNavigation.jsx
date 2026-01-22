import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const RoleBasedNavigation = ({ user, onLogout }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const employeeMenuItems = [
    {
      label: 'Tableau de Bord',
      path: '/employee-dashboard',
      icon: 'LayoutDashboard',
    },
    {
      label: 'Nouvelle Demande',
      path: '/leave-request-form',
      icon: 'FilePlus',
    },
  ];

  const managerMenuItems = [
    {
      label: 'Validation Manager',
      path: '/manager-validation',
      icon: 'ClipboardCheck',
    },
  ];

  const menuItems = user?.role === 'manager' ? managerMenuItems : employeeMenuItems;

  const isActivePath = (path) => {
    return location?.pathname === path;
  };

  const handleNavigation = (path) => {
    navigate(path);
    setIsMobileMenuOpen(false);
  };

  const handleLogout = () => {
    setIsMobileMenuOpen(false);
    if (onLogout) {
      onLogout();
    }
  };

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  const getUserInitials = () => {
    if (!user?.displayName) return 'U';
    const names = user?.displayName?.split(' ');
    if (names?.length >= 2) {
      return `${names?.[0]?.[0]}${names?.[1]?.[0]}`?.toUpperCase();
    }
    return user?.displayName?.substring(0, 2)?.toUpperCase();
  };

  return (
    <>
      <button
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        className="mobile-menu-button"
        aria-label="Toggle menu"
      >
        <Icon name={isMobileMenuOpen ? 'X' : 'Menu'} size={24} />
      </button>
      <header className="nav-header">
        <div className="nav-header-container">
          <div className="nav-logo-container">
            <div className="nav-logo">
              <Icon name="Briefcase" size={24} color="#FFFFFF" />
            </div>
            <span className="nav-logo-text">HR Leave Management</span>
          </div>

          <nav className="nav-menu">
            {menuItems?.map((item) => (
              <button
                key={item?.path}
                onClick={() => handleNavigation(item?.path)}
                className={`nav-menu-item ${isActivePath(item?.path) ? 'active' : ''}`}
              >
                <span className="flex items-center gap-2">
                  <Icon name={item?.icon} size={18} />
                  {item?.label}
                </span>
              </button>
            ))}
          </nav>

          <div className="user-context">
            <div className="user-info">
              <span className="user-name">{user?.displayName || 'Utilisateur'}</span>
              <span className="user-role">
                {user?.role === 'manager' ? 'Manager' : 'Employé'}
              </span>
            </div>
            <div className="user-avatar">{getUserInitials()}</div>
            <Button
              variant="ghost"
              size="icon"
              onClick={handleLogout}
              iconName="LogOut"
              className="hidden lg:flex"
            />
          </div>
        </div>
      </header>
      <div
        className={`mobile-menu-overlay ${!isMobileMenuOpen ? 'closed' : ''}`}
      >
        <div className="mobile-menu-content">
          <div className="mobile-menu-header">
            <div className="nav-logo-container">
              <div className="nav-logo">
                <Icon name="Briefcase" size={24} color="#FFFFFF" />
              </div>
              <span className="nav-logo-text">HR Leave</span>
            </div>
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="p-2 rounded-lg hover:bg-muted transition-smooth"
              aria-label="Close menu"
            >
              <Icon name="X" size={24} />
            </button>
          </div>

          <div className="user-context mb-6 p-4 bg-muted rounded-lg">
            <div className="flex items-center gap-3">
              <div className="user-avatar">{getUserInitials()}</div>
              <div className="flex flex-col">
                <span className="user-name">{user?.displayName || 'Utilisateur'}</span>
                <span className="user-role">
                  {user?.role === 'manager' ? 'Manager' : 'Employé'}
                </span>
              </div>
            </div>
          </div>

          <nav className="mobile-menu-items flex-1">
            {menuItems?.map((item) => (
              <button
                key={item?.path}
                onClick={() => handleNavigation(item?.path)}
                className={`mobile-menu-item ${isActivePath(item?.path) ? 'active' : ''}`}
              >
                <span className="flex items-center gap-3">
                  <Icon name={item?.icon} size={20} />
                  {item?.label}
                </span>
              </button>
            ))}
          </nav>

          <div className="mt-auto pt-6 border-t border-border">
            <Button
              variant="outline"
              fullWidth
              onClick={handleLogout}
              iconName="LogOut"
              iconPosition="left"
            >
              Déconnexion
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};

export default RoleBasedNavigation;