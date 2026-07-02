import { useState, useEffect } from 'react';
import './FlashSale.css';

export default function FlashSale({ onAddToCart }) {
  const [timeLeft, setTimeLeft] = useState({
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  const flashSaleProducts = [
    {
      id: 101,
      name: 'Croissant Bundle',
      originalPrice: 90000,
      salePrice: 55000,
      discount: 39,
      image: 'https://images.unsplash.com/photo-1585518462351-2a0ff7e9c6ec?w=200&h=200&fit=crop'
    },
    {
      id: 102,
      name: 'Donat Assorted',
      originalPrice: 60000,
      salePrice: 38000,
      discount: 37,
      image: 'https://images.unsplash.com/photo-1612039703137-31de7d415521?w=200&h=200&fit=crop'
    },
    {
      id: 103,
      name: 'Premium Cake',
      originalPrice: 150000,
      salePrice: 89000,
      discount: 41,
      image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=200&h=200&fit=crop'
    }
  ];

  // Countdown timer untuk flash sale - Real-time
  useEffect(() => {
    // Set end time saat component mount
    const getEndTime = () => {
      const stored = localStorage.getItem('flashSaleEndTime');
      if (stored) {
        const endTime = new Date(stored);
        // Jika waktu sudah lewat, buat baru
        if (endTime < new Date()) {
          const newEndTime = new Date(new Date().getTime() + 60 * 60 * 1000); // 1 jam dari sekarang
          localStorage.setItem('flashSaleEndTime', newEndTime.toISOString());
          return newEndTime;
        }
        return endTime;
      }
      const newEndTime = new Date(new Date().getTime() + 60 * 60 * 1000); // 1 jam dari sekarang
      localStorage.setItem('flashSaleEndTime', newEndTime.toISOString());
      return newEndTime;
    };

    const calculateTimeLeft = () => {
      const endTime = new Date(localStorage.getItem('flashSaleEndTime'));
      const now = new Date();
      const diff = endTime - now;

      if (diff <= 0) {
        return { hours: 0, minutes: 0, seconds: 0 };
      }

      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      return { hours, minutes, seconds };
    };

    getEndTime();
    setTimeLeft(calculateTimeLeft());

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="flash-sale-container">
      <div className="flash-sale-header">
        <div className="flash-sale-title">
          <h2>⚡ Flash Sale - Penawaran Terbatas!</h2>
          <span className="sale-badge">SALE</span>
        </div>
        <div className="countdown">
          <span className="countdown-label">Berakhir dalam:</span>
          <div className="countdown-timer">
            <span className="time-unit">
              <span className="time-value">{String(timeLeft.hours).padStart(2, '0')}</span>
              <span className="time-label">jam</span>
            </span>
            <span className="separator">:</span>
            <span className="time-unit">
              <span className="time-value">{String(timeLeft.minutes).padStart(2, '0')}</span>
              <span className="time-label">menit</span>
            </span>
            <span className="separator">:</span>
            <span className="time-unit">
              <span className="time-value">{String(timeLeft.seconds).padStart(2, '0')}</span>
              <span className="time-label">detik</span>
            </span>
          </div>
        </div>
      </div>

      <div className="flash-sale-products">
        {flashSaleProducts.map((product) => (
          <div key={product.id} className="flash-sale-item">
            <div className="flash-sale-image">
              <img src={product.image} alt={product.name} />
              <div className="discount-badge">
                <span>-{product.discount}%</span>
              </div>
            </div>
            <div className="flash-sale-info">
              <h4>{product.name}</h4>
              <div className="price-section">
                <span className="original-price">Rp {product.originalPrice.toLocaleString('id-ID')}</span>
                <span className="sale-price">Rp {product.salePrice.toLocaleString('id-ID')}</span>
              </div>
              <button
                className="btn-flash-add"
                onClick={() => onAddToCart({
                  id: product.id,
                  name: product.name,
                  price: product.salePrice,
                  image: product.image,
                  description: `Flash Sale - ${product.discount}% discount`
                })}
              >
                + Keranjang
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
