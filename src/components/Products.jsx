import ProductCard from './ProductCard';
import './Products.css';

export default function Products({ title, sectionId, products, onAddToCart }) {
  return (
    <section className="products-section" id={sectionId}>
      <div className="container">
        <h2 className="section-title">{title}</h2>
        <p className="section-subtitle">
          Pilihan terbaik dari koleksi roti dan pastry kami yang segar setiap hari
        </p>
        <div className="grid grid-3">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
