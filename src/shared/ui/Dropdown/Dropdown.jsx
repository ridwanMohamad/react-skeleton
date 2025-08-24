// src/shared/ui/ClickDropdown.jsx
import React, { useState, useRef, useEffect } from 'react';
import '@/shared/ui/Dropdown/Dropdown.css';

export const ClickDropdown = ({ 
  children, 
  trigger,
  position = 'bottom-right',
  className = '',
  onOpen,
  onClose
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const triggerRef = useRef(null);

  // Toggle dropdown on click
  const toggleDropdown = () => {
    setIsOpen(!isOpen);
    if (!isOpen && onOpen) onOpen();
    if (isOpen && onClose) onClose();
  };

  // Close dropdown
  const closeDropdown = () => {
    setIsOpen(false);
    if (onClose) onClose();
  };

  // Close on click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target) &&
          triggerRef.current && !triggerRef.current.contains(event.target)) {
        closeDropdown();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close on escape key
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === 'Escape' && isOpen) {
        closeDropdown();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen]);

  return (
    <div className="click-dropdown-container">
      {/* Trigger */}
      <div 
        ref={triggerRef}
        className={`click-dropdown-trigger ${isOpen ? 'active' : ''}`}
        onClick={toggleDropdown}
        role="button"
        aria-haspopup="true"
        aria-expanded={isOpen}
        tabIndex={0}
      >
        {typeof trigger === 'function' ? trigger(isOpen) : trigger}
      </div>

      {/* Dropdown Menu */}
      {isOpen && (
        <div 
          ref={dropdownRef}
          className={`click-dropdown-menu ${position} ${className} ${isOpen ? 'show' : ''}`}
          role="menu"
        >
          {children}
        </div>
      )}
    </div>
  );
};

// Dropdown Item Component
export const ClickDropdownItem = ({ 
  children, 
  icon, 
  onClick, 
  href,
  danger = false,
  disabled = false,
  shortcut
}) => {
  const handleClick = (e) => {
    if (disabled) return;
    if (onClick) onClick(e);
    // Close dropdown after click (unless prevented)
    if (onClick && e.defaultPrevented !== true) {
      const dropdown = e.currentTarget.closest('.click-dropdown-container');
      if (dropdown) {
        const closeBtn = dropdown.querySelector('[aria-expanded="true"]');
        if (closeBtn) {
          closeBtn.click();
        }
      }
    }
  };

  const Tag = href ? 'a' : 'button';
  
  return (
    <Tag
      className={`click-dropdown-item ${danger ? 'danger' : ''} ${disabled ? 'disabled' : ''}`}
      onClick={handleClick}
      href={href}
      role="menuitem"
      tabIndex={0}
      disabled={disabled}
    >
      {icon && <span className="click-dropdown-icon">{icon}</span>}
      <span className="click-dropdown-text">{children}</span>
      {shortcut && <span className="click-dropdown-shortcut">{shortcut}</span>}
    </Tag>
  );
};

// Divider Component
export const ClickDropdownDivider = () => (
  <div className="click-dropdown-divider" role="separator" />
);

// Submenu Component
export const ClickDropdownSubmenu = ({ label, children, icon }) => {
  const [isOpen, setIsOpen] = useState(false);
  const submenuRef = useRef(null);

  const toggleSubmenu = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsOpen(!isOpen);
  };

  // Close submenu on mouse leave
  // const handleMouseLeave = () => {
  //   setIsOpen(false);
  // };

  return (
    <div 
      className="click-dropdown-submenu"
      ref={submenuRef}
      // onMouseLeave={handleMouseLeave}
    >
      <button
        className="click-dropdown-item has-submenu"
        onClick={toggleSubmenu}
        aria-expanded={isOpen}
      >
        {icon && <span className="click-dropdown-icon">{icon}</span>}
        <span className="click-dropdown-text">{label}</span>
        <svg 
          className={`submenu-arrow ${isOpen ? 'rotate' : ''}`} 
          width="16" 
          height="16" 
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="9 18 15 12 9 6"></polyline>
        </svg>
      </button>
      
      {isOpen && (
        <div className="click-dropdown-submenu-menu">
          {children}
        </div>
      )}
    </div>
  );
};