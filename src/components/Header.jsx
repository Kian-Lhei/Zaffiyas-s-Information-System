import React, { useState } from 'react';
import logo from '../assets/image.png';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    return (
        <header className="header">
            <div className="container">
                <a href="#" className="logo">
                    {/* Fallback to text if image fails to load, or use image if available */}
                    <img src={logo} alt="Zaffiyas Logo" className="logo-img" />
                    <span>ZAFFIYA'S</span>
                </a>

                <button className="menu-toggle" onClick={toggleMenu}>
                    ☰
                </button>

                <nav className={`nav-links ${isMenuOpen ? 'open' : ''}`}>
                    <a href="#hero" onClick={() => setIsMenuOpen(false)}>Home</a>
                    <a href="#menu" onClick={() => setIsMenuOpen(false)}>Menu</a>
                    <a href="#about" onClick={() => setIsMenuOpen(false)}>About Us</a>
                    <a href="#contact" onClick={() => setIsMenuOpen(false)}>Contact</a>
                </nav>
            </div>
        </header>
    );
};

export default Header;
