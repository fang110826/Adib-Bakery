import { useState } from 'react';
import './PopularProducts.css';

export default function PopularProducts({ isOpen, onClose, onAddToCart }) {
  const popularProducts = [
    {
      id: 1,
      name: 'Croissant Butter Premium',
      price: 45000,
      image: 'https://images.unsplash.com/photo-1585518462351-2a0ff7e9c6ec?w=200&h=200&fit=crop',
      sold: 1250,
      rating: 4.9
    },
    {
      id: 2,
      name: 'Donat Glazed Strawberry',
      price: 35000,
      image: 'https://images.unsplash.com/photo-1612039703137-31de7d415521?w=200&h=200&fit=crop',
      sold: 890,
      rating: 4.8
    },
    {
      id: 3,
      name: 'Roti Gandum Whole Wheat',
      price: 50000,
      image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=200&h=200&fit=crop',
      sold: 756,
      rating: 4.7
    },
    {
      id: 4,
      name: 'Cheese Danish Mozzarella',
      price: 55000,
      image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=200&h=200&fit=crop',
      sold: 642,
      rating: 4.9
    },
    {
      id: 5,
      name: 'Baguette Prancis Asli',
      price: 60000,
      image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=200&h=200&fit=crop',
      sold: 578,
      rating: 4.8
    },
    {
      id: 6,
      name: 'Cake Vanilla Buttercream',
      price: 125000,
      image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=200&h=200&fit=crop',
      sold: 445,
      rating: 4.9
    }
  ];

  const handleAddToCart = (product) => {
    onAddToCart(product);
  };

  return (
    <>
      {isOpen && <div className="popular-backdrop" onClick={onClose}></div>}
      <div className={`popular-modal ${isOpen ? 'open' : ''}`}>
        <div className="popular-header">
          <h2>🔥 Produk Populer</h2>
          <button className="close-btn" onClick={onClose}>
            ✕
          </button>
        </div>

        <div className="popular-items">
          {popularProducts.map((product) => (
            <div key={product.id} className="popular-item">
              <div className="popular-image">
                <img src={product.image} alt={product.name} />
                <div className="popular-badge">
                  <span className="sold-count">Terjual {product.sold}</span>
                </div>
              </div>
              <div className="popular-info">
                <h4>{product.name}</h4>
                <div className="popular-rating">
                  <span className="rating-stars">{'★'.repeat(Math.floor(product.rating))}{'☆'.repeat(5 - Math.floor(product.rating))}</span>
                  <span className="rating-value">{product.rating}</span>
                </div>
                <p className="popular-price">Rp {product.price.toLocaleString('id-ID')}</p>
                <button
                  className="btn-add-popular"
                  onClick={() => handleAddToCart(product)}
                >
                  + Beli Sekarang
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="popular-footer">
          <p>💡 Produk-produk ini paling banyak diminati pelanggan kami!</p>
        </div>
      </div>
    </>
  );
}
