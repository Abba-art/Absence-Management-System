import React, { useState, useRef, useEffect } from 'react';
import Icon from '../AppIcon';
import Button from './Button';

const UserContextHeader = ({ user, onLogout }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const getUserInitials = () => {
    if (!user?.displayName) return 'U';
    const names = user?.displayName?.split(' ');
    if (names?.length >= 2) {
      return `${names?.[0]?.[0]}${names?.[1]?.[0]}`?.toUpperCase();
    }
    return user?.displayName?.substring(0, 2)?.toUpperCase();
  };

  const handleLogout = () => {
    setIsDropdownOpen(false);
    if (onLogout) {
      onLogout();
    }
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef?.current && !dropdownRef?.current?.contains(event?.target)) {
        setIsDropdownOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event?.key === 'Escape') {
        setIsDropdownOpen(false);
      }
    };

    if (isDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isDropdownOpen]);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
        className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted transition-smooth"
        aria-expanded={isDropdownOpen}
        aria-haspopup="true"
      >
        <div className="hidden md:flex flex-col items-end">
          <span className="text-sm font-medium text-foreground">
            {user?.displayName || 'Utilisateur'}
          </span>
          <span className="text-xs text-muted-foreground">
            {user?.role === 'manager' ? 'Manager' : 'Employé'}
          </span>
        </div>
        <div className="user-avatar">{getUserInitials()}</div>
        <Icon
          name="ChevronDown"
          size={16}
          className={`hidden md:block transition-transform duration-250 ${
            isDropdownOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      {isDropdownOpen && (
        <div className="absolute right-0 mt-2 w-64 bg-popover border border-border rounded-lg shadow-lg z-[200] animate-scale-in">
          <div className="p-4 border-b border-border">
            <div className="flex items-center gap-3">
              <div className="user-avatar">{getUserInitials()}</div>
              <div className="flex flex-col">
                <span className="text-sm font-medium text-popover-foreground">
                  {user?.displayName || 'Utilisateur'}
                </span>
                <span className="text-xs text-muted-foreground">
                  {user?.email || 'utilisateur@example.com'}
                </span>
              </div>
            </div>
          </div>

          <div className="p-2">
            <button
              onClick={() => {
                setIsDropdownOpen(false);
              }}
              className="w-full flex items-center gap-3 px-3 py-2 text-sm text-popover-foreground rounded-md hover:bg-muted transition-smooth"
            >
              <Icon name="User" size={16} />
              <span>Mon Profil</span>
            </button>
            <button
              onClick={() => {
                setIsDropdownOpen(false);
              }}
              className="w-full flex items-center gap-3 px-3 py-2 text-sm text-popover-foreground rounded-md hover:bg-muted transition-smooth"
            >
              <Icon name="Settings" size={16} />
              <span>Paramètres</span>
            </button>
          </div>

          <div className="p-2 border-t border-border">
            <Button
              variant="ghost"
              fullWidth
              onClick={handleLogout}
              iconName="LogOut"
              iconPosition="left"
              className="justify-start text-error hover:bg-error/10"
            >
              Déconnexion
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserContextHeader;