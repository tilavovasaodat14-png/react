import React, { useState, useEffect } from 'react';
import './Header.css';
import logo from '../../assets/IMAGE.svg';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scroll, setScroll] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScroll(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Articles', href: '#articles' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className={`header ${scroll ? 'scrolled' : 'transparent'}`}>
      <div className="container">
        
        {/* 1. LOGO */}
        <div className="logo-container">
          <img src={logo} alt="Cleaning X Logo" className="logo-img" />
        </div>

        {/* 2. NAV MENU (O'rtada) */}
        <nav className={`nav-menu ${isOpen ? 'active' : ''}`}>
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="nav-link" onClick={() => setIsOpen(false)}>
              {link.name}
            </a>
          ))}
        </nav>

        {/* 3. RIGHT SIDE (Cart & Button) */}
        <div className="header-right">
          <span className="cart-text">Cart (0)</span>
          <button className="btn-quote">Get a free quote</button>
        </div>

        {/* 4. BURGER BUTTON (Mobil uchun) */}
        <button className="burger-btn" onClick={() => setIsOpen(!isOpen)}>
          <span className="line"></span>
          <span className="line"></span>
          <span className="line"></span>
        </button>

      </div>
    </header>
  );
};

export default Header;