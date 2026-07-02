import './Header.css';

export default function Header() {
  return (
    <header className="header" id="home">
      <div className="header-content">
        <div className="header-text">
          <h1 className="header-title">Welcome To Our Website</h1>
          <p className="header-subtitle">
            Roti & Pastry Segar Berkualitas Premium Setiap Hari
          </p>
          <div className="header-features">
            <div className="feature">✨ Bahan Pilihan</div>
            <div className="feature">🎂 Roti Segar</div>
            <div className="feature">⚡ Pengiriman Cepat</div>
          </div>
          <a href="#bestseller" className="btn btn-primary">
            Belanja Sekarang
          </a>
        </div>
        <div className="header-image">
          <img 
            src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&h=400&fit=crop" 
            alt="Adib Bakery"
            className="bakery-image"
          />
        </div>
      </div>
    </header>
  );
}
