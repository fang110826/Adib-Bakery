import './Maps.css';

export default function Maps() {
  return (
    <section className="maps-section" id="location">
      <div className="container">
        <h2 className="section-title">Lokasi Kami</h2>
        <p className="section-subtitle">Kunjungi toko kami untuk merasakan langsung kesegaran roti dan pastry kami</p>

        <div className="maps-container">
          <div className="map-frame">
            <iframe
              title="Adib Bakery Location"
              width="100%"
              height="400"
              style={{ border: 0, borderRadius: '10px' }}
              loading="lazy"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d990.236575269613!2d109.67120166953978!3d-6.897026468168552!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7024258c25b6a7%3A0xc790602896ad18a5!2sGg.%204%2034%2C%20Sapuro%20Kebulen%2C%20Kec.%20Pekalongan%20Bar.%2C%20Kota%20Pekalongan%2C%20Jawa%20Tengah%2051112!5e0!3m2!1sid!2sid!4v1782803401147!5m2!1sid!2sid"
            ></iframe>
          </div>

          <div className="location-info">
            <div className="info-item">
              <h3>📍 Alamat</h3>
              <p>
                Jl. Sumatera Gg. 4 34, Sapuro Kebulen, Kec. Pekalongan Bar., Kota Pekalongan, Jawa Tengah 51112
              </p>
            </div>
            <div className="info-item">
              <h3>📞 Telepon</h3>
              <p>+62 8973513060</p>
            </div>
            <div className="info-item">
              <h3>⏰ Jam Operasional</h3>
              <p>Senin - Jumat: 07:00 - 20:00</p>
              <p>Sabtu - Minggu: 08:00 - 21:00</p>
            </div>
            <div className="info-item">
              <h3>✉️ Email</h3>
              <p>naufaladib1108@gmail.com</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
