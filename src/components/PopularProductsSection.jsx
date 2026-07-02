import './PopularProductsSection.css';

export default function PopularProductsSection({ onAddToCart }) {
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

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={i < Math.floor(rating) ? 'star full' : 'star'}>
        ★
      </span>
    ));
  };

  return (
    <section className="popular-products-section">
      <div className="container">
        <div className="section-title">
          <h2>🔥 Produk Populer</h2>
          <p>Produk pilihan dengan penjualan terbanyak dari pelanggan kami</p>
        </div>

        <div className="popular-grid">
          {popularProducts.map((product) => (
            <div key={product.id} className="popular-card">
              <div className="popular-image-wrapper">
                <img src={product.image} alt={product.name} className="popular-image" />
                <div className="sold-badge">
                  <span>📊 {product.sold.toLocaleString('id-ID')} terjual</span>
                </div>
              </div>

              <div className="popular-content">
                <h3>{product.name}</h3>

                <div className="rating-section">
                  <div className="stars">
                    {renderStars(product.rating)}
                  </div>
                  <span className="rating-value">{product.rating}</span>
                </div>

                <div className="popular-footer">
                  <span className="price">Rp {product.price.toLocaleString('id-ID')}</span>
                  <button
                    className="btn-add-popular"
                    onClick={() => onAddToCart(product)}
                    title="Beli sekarang"
                  >
                    Beli
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
