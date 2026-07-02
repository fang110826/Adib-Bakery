import { useState, useEffect, useRef } from 'react';
import $ from 'jquery';
import './Slider.css';

const sliderImages = [
  {
    url: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=960&h=250&fit=crop',
    title: 'Roti Gandum Premium',
    desc: 'Roti gandum berkualitas tinggi'
  },
  {
    url: 'https://images.unsplash.com/photo-1585518462351-2a0ff7e9c6ec?w=960&h=250&fit=crop',
    title: 'Croissant Butter',
    desc: 'Croissant dengan butter terbaik'
  },
  {
    url: 'https://images.unsplash.com/photo-1612039703137-31de7d415521?w=960&h=250&fit=crop',
    title: 'Donat Premium',
    desc: 'Donat lezat dengan berbagai topping'
  },
  {
    url: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=960&h=250&fit=crop',
    title: 'Kue Vanilla',
    desc: 'Kue vanilla dengan buttercream lembut'
  }
];

export default function Slider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const sliderMainRef = useRef(null);

  // Menggunakan Fade effect - animasi yang smooth dan elegant untuk showcase produk
  const changeSlideWithAnimation = (nextIndex) => {
    // Mencegah animasi ganda jika tombol diklik terlalu cepat
    if ($(sliderMainRef.current).is(':animated')) return;

    // Fade effect: Fade Out -> Ganti State -> Fade In
    $(sliderMainRef.current).fadeOut(500, () => {
      setCurrentIndex(nextIndex);
      $(sliderMainRef.current).fadeIn(500);
    });
  };

  // Auto-slide setiap 5 detik
  useEffect(() => {
    const interval = setInterval(() => {
      const nextIndex = (currentIndex + 1) % sliderImages.length;
      changeSlideWithAnimation(nextIndex);
    }, 5000);

    return () => clearInterval(interval);
  }, [currentIndex]);

  const goToSlide = (index) => {
    if (index !== currentIndex) {
      changeSlideWithAnimation(index);
    }
  };

  const nextSlide = () => {
    const nextIndex = (currentIndex + 1) % sliderImages.length;
    changeSlideWithAnimation(nextIndex);
  };

  const prevSlide = () => {
    const prevIndex = currentIndex === 0 ? sliderImages.length - 1 : currentIndex - 1;
    changeSlideWithAnimation(prevIndex);
  };

  return (
    <div className="slider-container">
      {/* Main slider dengan ref untuk jQuery fade animation */}
      <div className="slider-main" ref={sliderMainRef}>
        <img
          src={sliderImages[currentIndex].url}
          alt={sliderImages[currentIndex].title}
          className="slider-image"
        />
        <div className="slider-overlay">
          <div className="slider-content">
            <h2 className="slider-title">{sliderImages[currentIndex].title}</h2>
            <p className="slider-desc">{sliderImages[currentIndex].desc}</p>
            {/* <button className="slider-cta">Lihat Produk</button> */}
          </div>
        </div>

        <button className="slider-btn prev-btn" onClick={prevSlide} title="Slide sebelumnya">
          ❮
        </button>
        <button className="slider-btn next-btn" onClick={nextSlide} title="Slide berikutnya">
          ❯
        </button>
      </div>

      {/* Indicators */}
      <div className="slider-indicators">
        {sliderImages.map((_, index) => (
          <button
            key={index}
            className={`indicator ${index === currentIndex ? 'active' : ''}`}
            onClick={() => goToSlide(index)}
            title={`Slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}