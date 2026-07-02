import './Testimonials.css';

export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: 'Siti Nurhaliza',
      role: 'Pelanggan Setia',
      text: 'Roti dan pastry di Adib Bakery selalu segar dan lezat! Produk berkualitas premium dengan harga yang terjangkau. Recommended untuk semua orang!',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop',
      rating: 5
    },
    {
      id: 2,
      name: 'Budi Santoso',
      role: 'Pengusaha Kafe',
      text: 'Kami memesan kue custom di Adib Bakery untuk acara perusahaan. Hasilnya luar biasa! Pelayanan cepat dan profesional. Terima kasih!',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop',
      rating: 5
    },
    {
      id: 3,
      name: 'Ani Wijaya',
      role: 'Ibu Rumah Tangga',
      text: 'Sudah langganan 2 tahun. Kualitas tetap terjaga, roti selalu fresh. Lokasi strategis dan staff ramah. Tidak akan cari tempat lain!',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop',
      rating: 5
    },
    {
      id: 4,
      name: 'Rudi Hartono',
      role: 'Karyawan Kantor',
      text: 'Setiap pagi beli croissant di Adib Bakery. Selalu jadi favorit teman-teman. Harga promo juga sering ada. Mantap!',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop',
      rating: 5
    },
    {
      id: 5,
      name: 'Eka Permata',
      role: 'Content Creator',
      text: 'Hasil foto produk di Adib Bakery selalu bagus untuk Instagram. Produk cantik dan berkualitas. Partner terbaik untuk konten!',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop',
      rating: 5
    },
    {
      id: 6,
      name: 'Hendra Wijaya',
      role: 'Pelanggan Baru',
      text: 'Pertama kali beli di Adib Bakery dan langsung jatuh cinta! Kualitas premium, harga kompetitif, dan stoknya selalu lengkap.',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop',
      rating: 5
    }
  ];

  const renderStars = (rating) => {
    return <span className="stars">{'★'.repeat(rating)}{'☆'.repeat(5 - rating)}</span>;
  };

  return (
    <section className="testimonials-section">
      <div className="testimonials-container">
        <h2 className="testimonials-title">⭐ Apa Kata Pelanggan Kami?</h2>
        <p className="testimonials-subtitle">
          Ribuan pelanggan puas telah mempercayai kualitas roti dan pastry kami
        </p>

        <div className="testimonials-grid">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="testimonial-card">
              <div className="testimonial-header">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="testimonial-avatar"
                />
                <div className="testimonial-info">
                  <h4>{testimonial.name}</h4>
                  <p className="testimonial-role">{testimonial.role}</p>
                </div>
              </div>
              <div className="testimonial-rating">
                {renderStars(testimonial.rating)}
              </div>
              <p className="testimonial-text">"{testimonial.text}"</p>
            </div>
          ))}
        </div>

        <div className="testimonials-stats">
          <div className="stat">
            <span className="stat-number">5000+</span>
            <span className="stat-label">Pelanggan Puas</span>
          </div>
          <div className="stat">
            <span className="stat-number">2+ Tahun</span>
            <span className="stat-label">Berdiri</span>
          </div>
          <div className="stat">
            <span className="stat-number">100%</span>
            <span className="stat-label">Kepuasan</span>
          </div>
        </div>
      </div>
    </section>
  );
}
