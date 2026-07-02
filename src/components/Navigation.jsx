import { useState } from 'react';
import './Navigation.css';

export default function Navigation({ onCartClick, cartItemsCount = 0 }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <nav className="navbar">
      <div className="container navbar-container">
        <div className="logo">
          <h1>🍞 Adib Bakery</h1>
        </div>

        <button className="hamburger" onClick={toggleMenu}>
          <span></span>
          <span></span>
          <span></span>
        </button>

        <ul className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
          <li>
            <a onClick={() => scrollToSection('home')} href="#home">
              Beranda
            </a>
          </li>
          <li>
            <a onClick={() => scrollToSection('bestseller')} href="#bestseller">
              Best Seller
            </a>
          </li>
          <li>
            <a onClick={() => scrollToSection('featured')} href="#featured">
              Unggulan
            </a>
          </li>
          <li>
            <a onClick={() => scrollToSection('location')} href="#location">
              Lokasi
            </a>
          </li>
          <li>
            <a onClick={() => scrollToSection('contact')} href="#contact">
              Kontak
            </a>
          </li>
        </ul>

        <div className="nav-buttons">

          <button className="cart-btn" onClick={onCartClick} title="Keranjang Belanja">
            🛒 Keranjang
            {cartItemsCount > 0 && <span className="cart-badge">{cartItemsCount}</span>}
          </button>
        </div>
      </div>
    </nav>
  );
}
