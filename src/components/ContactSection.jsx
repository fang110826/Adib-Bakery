import './ContactSection.css';

export default function ContactSection() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Terima kasih telah menghubungi kami! Kami akan membalas pesan Anda segera.');
    e.target.reset();
  };

  return (
    <section className="contact-section" id="contact">
      <div className="container">
        <h2 className="section-title">Hubungi Kami</h2>
        <p className="section-subtitle">Ada pertanyaan atau ingin melakukan pemesanan khusus?</p>

        <div className="contact-container">
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Nama Anda</label>
              <input type="text" id="name" name="name" required />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input type="email" id="email" name="email" required />
            </div>
            <div className="form-group">
              <label htmlFor="phone">No. Telepon</label>
              <input type="tel" id="phone" name="phone" required />
            </div>
            <div className="form-group">
              <label htmlFor="message">Pesan</label>
              <textarea id="message" name="message" rows="5" required></textarea>
            </div>
            <button type="submit" className="btn btn-primary">
              Kirim Pesan
            </button>
          </form>

          <div className="contact-social">
            <h3>Ikuti Kami</h3>
            <div className="social-links">
              <a
                href="https://www.youtube.com/@adibbakery"
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn youtube"
                title="YouTube"
              >
                📺 YouTube
              </a>
              <a
                href="https://www.instagram.com/adibbakery"
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn instagram"
                title="Instagram"
              >
                📷 Instagram
              </a>
              <a
                href="https://www.facebook.com/adibbakery"
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn facebook"
                title="Facebook"
              >
                👍 Facebook
              </a>
              <a
                href="https://wa.me/6212345678"
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn whatsapp"
                title="WhatsApp"
              >
                💬 WhatsApp
              </a>
              <a
                href="https://www.tiktok.com/@adibbakery"
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn tiktok"
                title="TikTok"
              >
                🎵 TikTok
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
