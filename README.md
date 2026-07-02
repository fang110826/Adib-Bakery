# 🍞 Adib Bakery - Web Aplikasi Toko Roti

Aplikasi web yang modern dan responsive untuk toko roti (bakery) yang dibangun menggunakan **React** dan **Vite**.

## 📋 Fitur-Fitur

### ✅ Sudah Diimplementasikan:

1. **✅ Navigasi (Navigation Bar)**
   - Menu responsif dengan smooth scrolling
   - Tombol keranjang belanja
   - Mobile-friendly hamburger menu

2. **✅ Header**
   - Banner dengan gambar tema bakery yang menarik
   - Deskripsi singkat dan fitur unggulan
   - Call-to-action button "Belanja Sekarang"

3. **✅ Slider/Carousel**
   - Menampilkan produk unggulan secara otomatis
   - Ukuran: 960px (lebar) x 250px (tinggi)
   - Navigasi manual dengan tombol prev/next
   - Indicator dots untuk navigasi cepat
   - Auto-rotate setiap 5 detik

4. **✅ Produk Terlaris (Best Seller)**
   - 6 produk unggulan terbaik
   - Setiap produk dilengkapi:
     - Gambar berkualitas tinggi
     - Nama produk
     - Deskripsi detail
     - Harga (format Rupiah)
     - Tombol "Tambah ke Keranjang"

5. **✅ Produk Unggulan (Featured Products)**
   - 6 produk premium/unggulan
   - Format sama seperti best seller
   - Layout grid yang responsif

6. **✅ Sistem Keranjang Belanja**
   - Modal side-panel yang elegan
   - Tampilkan semua item yang ditambahkan
   - Fitur tambah/kurangi jumlah
   - Kalkulasi otomatis total harga
   - Opsi hapus item

7. **✅ Metode Pembayaran**
   - QRIS (QR Code Indonesian Standard)
   - Tunai
   - Integrasi payment gateway siap untuk dikembangkan

8. **✅ Integrasi Google Maps**
   - Menampilkan lokasi toko secara real-time
   - Informasi lengkap:
     - Alamat
     - No. Telepon
     - Jam operasional
     - Email

9. **✅ Kontak & Social Media**
   - Form kontak untuk pertanyaan
   - Link ke social media:
     - 📺 YouTube
     - 📷 Instagram
     - 👍 Facebook
     - 💬 WhatsApp
     - 🎵 TikTok

10. **✅ Footer**
    - Informasi toko
    - Jam operasional
    - Kontak lengkap
    - Link social media
    - **NIM dan Nama Mahasiswa** (perlu disesuaikan)
    - Copyright dan kredit

11. **✅ Desain & UI/UX**
    - Tema warna coklat/krem yang sesuai untuk bakery
    - Animasi smooth dan transisi yang menarik
    - Fully responsive (mobile, tablet, desktop)
    - Loading animations
    - Hover effects pada elemen interaktif

## 🚀 Cara Menjalankan

### Development Mode
```bash
cd AdibBakery
npm install
npm run dev
```
Aplikasi akan berjalan di `http://localhost:5174`

### Production Build
```bash
npm run build
npm run preview
```
Hasil build akan tersimpan di folder `dist/`

## 📁 Struktur Project

```
AdibBakery/
├── src/
│   ├── components/
│   │   ├── Navigation.jsx         # Menu navigasi
│   │   ├── Header.jsx             # Banner header
│   │   ├── Slider.jsx             # Carousel slider
│   │   ├── Products.jsx           # Komponen produk
│   │   ├── ProductCard.jsx        # Card produk individual
│   │   ├── Cart.jsx               # Modal keranjang belanja
│   │   ├── Maps.jsx               # Section Google Maps
│   │   ├── ContactSection.jsx     # Form kontak & social media
│   │   ├── Footer.jsx             # Footer dengan info & kredit
│   │   └── *.css                  # Styling untuk setiap komponen
│   ├── data/
│   │   └── products.js            # Data produk (Best Seller & Featured)
│   ├── App.jsx                    # Komponen utama
│   ├── App.css                    # Global styling
│   ├── index.css                  # Reset & utility CSS
│   └── main.jsx                   # Entry point
├── public/                        # File static
├── package.json
├── vite.config.js
└── README.md
```

## 🎨 Tema & Warna

- **Primary**: `#8b4513` (Saddle Brown)
- **Secondary**: `#d4a574` (Gold/Tan)
- **Background Light**: `#f5e6d3` (Cream)
- **Text**: `#333` (Dark Gray)

## 📦 Dependencies

- **react**: ^19.2.6 - Library UI
- **react-dom**: ^19.2.6 - Rendering
- **jquery**: ^3.7.1 - DOM manipulation (opsional untuk slider advanced)
- **slick-carousel**: ^1.8.1 - Carousel library (opsional)

## 🔧 Kustomisasi

### 1. Ganti NIM dan Nama di Footer
Edit file `src/components/Footer.jsx`:
```jsx
<p className="student-info">
  <strong>Nama: NAMA ANDA</strong> | <strong>NIM: NIM_ANDA</strong>
</p>
```

### 2. Ganti Produk
Edit file `src/data/products.js`:
```javascript
export const bestSellerProducts = [
  {
    id: 1,
    name: 'Nama Produk',
    price: 50000,
    image: 'URL_GAMBAR',
    description: 'Deskripsi produk...'
  },
  // ...
];
```

### 3. Ganti Informasi Kontak
Edit file `src/components/Maps.jsx` dan `src/components/Footer.jsx`:
```jsx
<p>+62 (021) 1234-5678</p>  // Ganti nomor telepon
<p>Jl. Roti Lezat No. 123, Jakarta Selatan 12345</p>  // Ganti alamat
```

### 4. Ganti Google Maps Location
Di file `src/components/Maps.jsx`, ubah URL embed Google Maps:
```jsx
src="https://www.google.com/maps/embed?pb=YOUR_MAPS_EMBED_CODE"
```

## 🎯 Fitur Tambahan yang Dapat Dikembangkan

1. **Payment Gateway Integration**
   - Midtrans SNAP
   - GoPay/OVO
   - Bank Transfer

2. **Database Integration**
   - Firebase/Supabase untuk penyimpanan produk
   - Real-time updates

3. **Admin Dashboard**
   - Manajemen produk
   - Lihat order
   - Analytics

4. **Order History**
   - Simpan riwayat pesanan
   - Notifikasi pesanan

5. **Video Section** (Optional)
   - Embed YouTube video promo (45 detik)
   - Ukuran 300x960px

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

Aplikasi fully responsive dan dioptimalkan untuk semua ukuran layar.

## ✨ Performa & Optimasi

- **Build Size**: ~208KB (gzip: 64.73KB)
- **CSS Size**: ~15.61KB (gzip: 3.70KB)
- Lazy loading untuk gambar
- Smooth animations & transitions
- Optimized assets

## 📄 Catatan

- Gambar menggunakan Unsplash API (dapat diganti dengan gambar lokal)
- Maps menggunakan Google Maps Embed (perlu API key untuk production)
- Social media links perlu disesuaikan dengan akun actual

## 🛠️ Build & Deploy

### Sebelum Deploy:
1. Ganti NIM dan Nama di Footer
2. Update nomor telepon, alamat, email
3. Ganti social media links
4. Ganti gambar dengan asset lokal (opsional)
5. Test di multiple devices

### Deploy ke:
- **Vercel**: `npm i -g vercel` → `vercel`
- **Netlify**: Upload folder `dist/` ke Netlify
- **GitHub Pages**: Push ke repository
- **Traditional Hosting**: Upload folder `dist/` via FTP

## 📞 Support & Info

**Dibuat dengan ❤️ menggunakan React + Vite**

*Catatan: Ganti NIM dan Nama sesuai identitas Anda sebelum submission*

---

**Happy Coding! 🎉**
