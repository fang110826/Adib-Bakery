import './ProductCard.css';

export default function ProductCard({ product, onAddToCart }) {
  const handleAddToCart = () => {
    onAddToCart(product);
  };

  return (
    <div className="product-card">
      <div className="product-image-wrapper">
        <img src={product.image} alt={product.name} className="product-image" />
        <div className="product-overlay">
          <button className="btn btn-primary" onClick={handleAddToCart}>
            🛒 Tambah ke Keranjang
          </button>
        </div>
      </div>
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-description">{product.description}</p>
        <div className="product-footer">
          <span className="product-price">Rp {product.price.toLocaleString('id-ID')}</span>
        </div>
      </div>
    </div>
  );
}
