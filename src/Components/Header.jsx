import { useState } from "react";
import logoDark from "../assets/logo-dark.svg";
import hamburger from "../assets/icon-hamburger.svg"
import './Header.css';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      
      {/* Logo */}
      <img src={logoDark} alt="" className="logo" />
     

      {/* Desktop Menu */}
      <ul className="menu">
        <li>Home</li>
        <li>About</li>
        <li>Contact</li>
        <li>Blog</li>
        <li>Careers</li>
      </ul>

      {/* Button */}
      <button className="btn-invite">
        Request Invite
      </button>

      {/* Hamburger */}
      <img src={hamburger} alt=""   className="hamburger"
        onClick={() => setOpen(!open)}/>
    

      {/* Mobile Menu */}
      {open && (
        <div className="mobile-menu ">
          <ul className="mobile-ul">
            <li>Home</li>
            <li>About</li>
            <li>Contact</li>
            <li>Blog</li>
            <li>Careers</li>
          </ul>
        </div>
      )}
      
    </nav>
  );
}

