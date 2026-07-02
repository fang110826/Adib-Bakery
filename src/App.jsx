import { useState } from 'react';
import Navigation from './components/Navigation';
import Header from './components/Header';
import Slider from './components/Slider';
import FlashSale from './components/FlashSale';
import Products from './components/Products';
import ProductReview from './components/ProductReview';
import Testimonials from './components/Testimonials';
import PopularProductsSection from './components/PopularProductsSection';
import Maps from './components/Maps';
import ContactSection from './components/ContactSection';
import Cart from './components/Cart';
import Footer from './components/Footer';
import Toast from './components/Toast';
import { bestSellerProducts, featuredProducts } from './data/products';
import './App.css';

export default function App() {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleAddToCart = (product) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === product.id);

      if (existingItem) {
        showToast(`${product.name} ditambahkan lagi (qty: ${existingItem.quantity + 1})`, 'info');
        return prevItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      showToast(`✓ "${product.name}" ditambahkan ke keranjang!`, 'success');
      return [...prevItems, { ...product, quantity: 1 }];
    });
  };

  const handleRemoveFromCart = (productId) => {
    setCartItems((prevItems) =>
      prevItems.filter((item) => item.id !== productId)
    );
  };

  const handleUpdateQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      handleRemoveFromCart(productId);
    } else {
      setCartItems((prevItems) =>
        prevItems.map((item) =>
          item.id === productId ? { ...item, quantity: newQuantity } : item
        )
      );
    }
  };

  const handleOpenCart = () => {
    setIsCartOpen(true);
  };

  const handleCloseCart = () => {
    setIsCartOpen(false);
  };


  return (
    <div className="app">
      <Navigation 
        onCartClick={handleOpenCart}
        cartItemsCount={cartItems.length}
      />
      <Header />
      <Slider />
      
      {/* Flash Sale Section */}
      <FlashSale onAddToCart={handleAddToCart} />
      
      <Products
        title="🌟 Best Seller"
        sectionId="bestseller"
        products={bestSellerProducts}
        onAddToCart={handleAddToCart}
      />
      <Products
        title="👑 Produk Unggulan"
        sectionId="featured"
        products={featuredProducts}
        onAddToCart={handleAddToCart}
      />
      
      {/* Product Reviews Section */}
      <ProductReview />
      
      {/* Testimonials Section */}
      <Testimonials />
      
      {/* Popular Products Section */}
      <PopularProductsSection onAddToCart={handleAddToCart} />
      
      <Maps />
      <ContactSection />
      <Footer />

      {/* Cart Modal */}
      <Cart
        isOpen={isCartOpen}
        onClose={handleCloseCart}
        cartItems={cartItems}
        onRemoveFromCart={handleRemoveFromCart}
        onUpdateQuantity={handleUpdateQuantity}
      />



      {/* Toast Notification */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}
