import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-section">
          <h3>Tentang Adib Bakery</h3>
          <p>
            Toko roti dan pastry terbaik dengan produk berkualitas premium. Kami berkomitmen
            memberikan roti dan pastry segar setiap hari dengan bahan-bahan pilihan terbaik.
          </p>
        </div>

        <div className="footer-section">
          <h3>Jam Operasional</h3>
          <ul>
            <li>Senin - Jumat: 07:00 - 20:00</li>
            <li>Sabtu - Minggu: 08:00 - 21:00</li>
            <li>Hari Libur: 09:00 - 19:00</li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Hubungi Kami</h3>
          <ul>
            <li>📞 +62 8973513060</li>
            <li>📧 naufaladib1108@gmail.com</li>
            <li>📍 Jl. Sumatera Gg. 4 34, Sapuro Kebulen, Kec. Pekalongan Bar</li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Ikuti Kami</h3>
          <div className="footer-social">
            <a href="https://instagram.com/adibbakery" target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
            <a href="https://facebook.com/adibbakery" target="_blank" rel="noopener noreferrer">
              Facebook
            </a>
            <a href="https://youtube.com/@adibbakery" target="_blank" rel="noopener noreferrer">
              YouTube
            </a>
            <a href="https://tiktok.com/@adibbakery" target="_blank" rel="noopener noreferrer">
              TikTok
            </a>
          </div>
        </div>
      </div>

      <div className="footer-divider"></div>

      <div className="footer-bottom">
        <p>
          © {currentYear} <strong>Adib Bakery</strong>. All Rights Reserved.
        </p>
        <p className="student-info">
          <strong>Nama: Muhammad Naufal Adib</strong> | <strong>NIM: 25.240.0011</strong>
        </p>
        {/* <p className="disclaimer">
          Dibuat dengan ❤️ menggunakan React + Vite
        </p> */}
      </div>
    </footer>
  );
}
