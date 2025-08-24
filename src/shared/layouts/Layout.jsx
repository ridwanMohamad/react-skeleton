// In your Layout.jsx
import { useAppSelector } from "@/shared/hooks/hooks";
import { Link } from "react-router-dom";
import {
  ClickDropdown,
  ClickDropdownItem,
  ClickDropdownDivider,
  ClickDropdownSubmenu,
} from "@/shared/ui/Dropdown/Dropdown";
import "./Layout.css";
import { useState } from "react";
import { Sidebar } from "./Sidebar";
export const Layout = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { user } = useAppSelector((state) => state.auth);

  const handleLogout = () => {
    // Dispatch logout action
    window.location.href = "/login";
  };

  const handleSettings = () => {
    console.log("Open settings");
  };

  const handleProfile = () => {
    console.log("Open profile");
  };

  // User avatar component
  const UserAvatar = () => (
    <div className="user-avatar">
      {user?.name?.charAt(0)?.toUpperCase() ||
        user?.email?.charAt(0)?.toUpperCase() ||
        "U"}
    </div>
  );

  return (
    <div className="layout">
      
      <Sidebar isOpen={isOpen} setIsOpen={setIsOpen}/> 
      <div className="content-layout">
      <header className="layout-header">
        <div className="header-container">
          <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            <div className="hamburger-container">
              <div onClick={() => setIsOpen(!isOpen)} className={`hamburger ${isOpen ? "active" : ""}`}>
                <span></span>
                <span></span>
                <span></span>
              </div>
              </div>
            <div class="vertical-divider-animated"></div>
            <Link to="/" className="logo">
              MY APP
            </Link>
            
          </div>
          <nav className="nav">
            {user ? (
              <ClickDropdown
                trigger={(isOpen) => (
                  <div className={`user-trigger ${isOpen ? "active" : ""}`}>
                    <UserAvatar />
                    <span className="user-name">{user.name || user.email}</span>
                    <svg
                      className={`chevron ${isOpen ? "rotate" : ""}`}
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="6 9 12 15 18 9"></polyline>
                    </svg>
                  </div>
                )}
                position="bottom-right"
                onOpen={() => console.log("Dropdown opened")}
                onClose={() => console.log("Dropdown closed")}
              >
                <ClickDropdownItem
                  icon="👤"
                  onClick={handleProfile}
                  shortcut="P"
                >
                  My Profile
                </ClickDropdownItem>
                <ClickDropdownItem
                  icon="⚙️"
                  onClick={handleSettings}
                  shortcut="S"
                >
                  Settings
                </ClickDropdownItem>

                <ClickDropdownSubmenu label="Help" icon="❓">
                  <ClickDropdownItem icon="📘">Documentation</ClickDropdownItem>
                  <ClickDropdownItem icon="🎥">Tutorials</ClickDropdownItem>
                  <ClickDropdownItem icon="💬">
                    Contact Support
                  </ClickDropdownItem>
                </ClickDropdownSubmenu>

                <ClickDropdownDivider />

                <ClickDropdownItem
                  icon="🌙"
                  onClick={() => console.log("Toggle dark mode")}
                  shortcut="D"
                >
                  Dark Mode
                </ClickDropdownItem>

                <ClickDropdownItem
                  icon="📤"
                  danger
                  onClick={handleLogout}
                  shortcut="L"
                >
                  Logout
                </ClickDropdownItem>
              </ClickDropdown>
            ) : (
              <Link to="/login" className="nav-link">
                Login
              </Link>
            )}
          </nav>
        </div>
      </header>
      <main className={`layout-main`}>
        <div className="content-wrapper">{children}</div>
      </main>

      <footer className="layout-footer">
        <div className="footer-container">
          &copy; {new Date().getFullYear()} My Scalable React App
        </div>
      </footer>
      </div>
      
    </div>
  );
};
