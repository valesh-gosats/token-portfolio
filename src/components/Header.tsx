import React from "react";
import logo from "../assets/logo.png";
import "./Header.css";

interface HeaderProps {
  connectButton: React.ReactNode;
}

const Header: React.FC<HeaderProps> = ({
  connectButton,
}) => {
  return (
    <header className="header">
      <div className="header-container">
        <div className="header-left">
          <img src={logo} alt="Token Portfolio" className="header-logo" />
          <h1 className="header-title">Token Portfolio</h1>
        </div>

        <div className="header-right">{connectButton}</div>
      </div>
    </header>
  );
};

export default Header;
