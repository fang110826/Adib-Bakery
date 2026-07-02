import { useState } from 'react';
import './Wishlist.css';

export default function Wishlist({ isOpen, onClose, wishlistItems, onRemoveFromWishlist, onAddToCart }) {
  const handleAddToCartFromWishlist = (item) => {
    onAddToCart(item);
    alert(`✓ "${item.name}" ditambahkan ke keranjang!`);
  };

  return (
    <>
      {isOpen && <div className="wishlist-backdrop" onClick={onClose}></div>}
      <div className={`wishlist-modal ${isOpen ? 'open' : ''}`}>
        <div className="wishlist-header">
          <h2>❤️ Wishlist Saya</h2>
          <button className="close-btn" onClick={onClose}>
            ✕
          </button>
        </div>

        <div className="wishlist-items">
          {wishlistItems.length === 0 ? (
            <div className="empty-wishlist">
              <p>❤️ Wishlist kosong</p>
              <p className="text-small">Tambahkan produk favorit Anda!</p>
            </div>
          ) : (
            wishlistItems.map((item) => (
              <div key={item.id} className="wishlist-item">
                <img src={item.image} alt={item.name} className="wishlist-item-image" />
                <div className="wishlist-item-info">
                  <h4>{item.name}</h4>
                  <p className="wishlist-item-desc">{item.description}</p>
                  <p className="wishlist-item-price">Rp {item.price.toLocaleString('id-ID')}</p>
                </div>
                <div className="wishlist-item-actions">
                  <button
                    className="btn-add-cart"
                    onClick={() => handleAddToCartFromWishlist(item)}
                    title="Tambah ke keranjang"
                  >
                    🛒 Beli
                  </button>
                  <button
                    className="btn-remove"
                    onClick={() => onRemoveFromWishlist(item.id)}
                    title="Hapus dari wishlist"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
}
