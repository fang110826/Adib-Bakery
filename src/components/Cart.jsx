import { useState } from 'react';
import './Cart.css';

export default function Cart({ isOpen, onClose, cartItems, onRemoveFromCart, onUpdateQuantity }) {
  const [paymentMethod, setPaymentMethod] = useState('qris');
  const [removingId, setRemovingId] = useState(null);
  const [showQRIS, setShowQRIS] = useState(false);

  const totalPrice = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const taxPrice = Math.round(totalPrice * 0.1); // PPN 10%
  const finalPrice = totalPrice + taxPrice;



  const handleCheckout = () => {
    if (cartItems.length === 0) {
      alert('Keranjang belanja kosong!');
      return;
    }

    if (paymentMethod === 'qris') {
      setShowQRIS(true);
    } else if (paymentMethod === 'transfer') {
      alert(`Total pembayaran: Rp ${finalPrice.toLocaleString('id-ID')}\n\nBank Transfer: BCA 1234567890\nAtas Nama: Adib Bakery`);
    } else if (paymentMethod === 'cash') {
      alert(`Total pembayaran: Rp ${finalPrice.toLocaleString('id-ID')}\n\nSilakan datang ke toko untuk pembayaran tunai.`);
    }
  };

  const handleCompletePayment = () => {
    setShowQRIS(false);
    alert(`✅ Pembayaran berhasil!\n\nTotal: Rp ${finalPrice.toLocaleString('id-ID')}\n\nTerimakasih telah berbelanja!`);
    onClose();
  };

  return (
    <>
      {isOpen && <div className="cart-backdrop" onClick={onClose}></div>}
      <div className={`cart-modal ${isOpen ? 'open' : ''}`}>
        
        {/* CART VIEW */}
        {!showQRIS && (
          <>
            <div className="cart-header">
              <h2>🛒 Keranjang Belanja</h2>
              <button className="close-btn" onClick={onClose}>
                ✕
              </button>
            </div>

            <div className="cart-items">
              {cartItems.length === 0 ? (
                <div className="empty-cart">
                  <p>🥐 Keranjang belanja kosong</p>
                  <p className="text-small">Mulai belanja sekarang dan nikmati produk kami!</p>
                </div>
              ) : (
                cartItems.map((item) => (
                  <div key={item.id} className={`cart-item ${removingId === item.id ? 'removing' : ''}`}>
                    <img src={item.image} alt={item.name} className="cart-item-image" />
                    <div className="cart-item-info">
                      <h4>{item.name}</h4>
                      <p className="cart-item-price">Rp {item.price.toLocaleString('id-ID')}</p>
                    </div>
                    <div className="cart-item-controls">
                      <button
                        className="qty-btn"
                        onClick={() =>
                          onUpdateQuantity(item.id, item.quantity - 1)
                        }
                        title="Kurangi jumlah atau hapus produk"
                      >
                        −
                      </button>
                      <span className="qty-display">{item.quantity}</span>
                      <button
                        className="qty-btn"
                        onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                        title="Tambah jumlah"
                      >
                        +
                      </button>
                    </div>
                    <div className="cart-item-total">
                      Rp {(item.price * item.quantity).toLocaleString('id-ID')}
                    </div>

                  </div>
                ))
              )}
            </div>

            {cartItems.length > 0 && (
              <>
                <div className="cart-summary">
                  <div className="summary-row">
                    <span>Subtotal:</span>
                    <span>Rp {totalPrice.toLocaleString('id-ID')}</span>
                  </div>
                  <div className="summary-row">
                    <span>PPN 10%:</span>
                    <span>Rp {taxPrice.toLocaleString('id-ID')}</span>
                  </div>
                  <div className="summary-row total">
                    <span>Total:</span>
                    <span>Rp {finalPrice.toLocaleString('id-ID')}</span>
                  </div>
                </div>

                <div className="payment-method">
                  <h3>💳 Metode Pembayaran</h3>
                  <div className="payment-options">
                    <label className="radio-label">
                      <input
                        type="radio"
                        name="payment"
                        value="qris"
                        checked={paymentMethod === 'qris'}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                      />
                      <span>📱 QRIS (E-Wallet)</span>
                    </label>
                    <label className="radio-label">
                      <input
                        type="radio"
                        name="payment"
                        value="transfer"
                        checked={paymentMethod === 'transfer'}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                      />
                      <span>🏦 Transfer Bank</span>
                    </label>
                    <label className="radio-label">
                      <input
                        type="radio"
                        name="payment"
                        value="cash"
                        checked={paymentMethod === 'cash'}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                      />
                      <span>💵 Tunai</span>
                    </label>
                  </div>
                </div>

                <button className="btn btn-primary checkout-btn" onClick={handleCheckout}>
                  Lanjut ke Pembayaran ({cartItems.length} item)
                </button>
              </>
            )}
          </>
        )}

        {/* QRIS PAYMENT VIEW */}
        {showQRIS && (
          <div className="qris-container">
            <div className="qris-header">
              <button className="qris-back-btn" onClick={() => setShowQRIS(false)}>
                ← Kembali
              </button>
              <h2>Pembayaran QRIS</h2>
            </div>

            <div className="qris-content">
              <div className="qris-info">
                <h3>Silakan Scan QRIS</h3>
                <p>Gunakan aplikasi pembayaran digital Anda untuk scan kode di bawah ini</p>
              </div>

              <div className="qris-display">
                <div className="qris-placeholder">
                  {/* Placeholder untuk gambar QRIS yang akan di-upload */}
                  <div className="qris-image-area">
                    📱 QR CODE
                  </div>
                  <p className="qris-note">Gambar QRIS akan ditampilkan di sini</p>
                </div>
              </div>

              <div className="qris-details">
                <div className="detail-row">
                  <span>Merchant:</span>
                  <span>Adib Bakery</span>
                </div>
                <div className="detail-row">
                  <span>Subtotal:</span>
                  <span>Rp {totalPrice.toLocaleString('id-ID')}</span>
                </div>
                <div className="detail-row">
                  <span>Pajak (10%):</span>
                  <span>Rp {taxPrice.toLocaleString('id-ID')}</span>
                </div>
                <div className="detail-row total-row">
                  <span>Total Pembayaran:</span>
                  <span className="total-amount">Rp {finalPrice.toLocaleString('id-ID')}</span>
                </div>
              </div>

              <div className="qris-actions">
                <button className="btn btn-success" onClick={handleCompletePayment}>
                  ✓ Pembayaran Selesai
                </button>
                <button className="btn btn-secondary" onClick={() => setShowQRIS(false)}>
                  Batal
                </button>
              </div>

              <div className="qris-footer">
                <p>⏱️ Tunggu hingga pembayaran dikonfirmasi...</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
