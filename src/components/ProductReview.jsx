import { useState } from 'react';
import './ProductReview.css';

export default function ProductReview() {
  const [reviews, setReviews] = useState([
    {
      id: 1,
      name: 'Siti Nurhaliza',
      rating: 5,
      date: '2025-06-28',
      comment: 'Roti ini sangat lezat dan segar! Recommended banget untuk semua orang.',
      product: 'Croissant Butter Premium'
    },
    {
      id: 2,
      name: 'Budi Santoso',
      rating: 4,
      date: '2025-06-27',
      comment: 'Donat-donatnya empuk dan tidak terlalu manis. Bagus untuk keluarga!',
      product: 'Donat Glazed Strawberry'
    },
    {
      id: 3,
      name: 'Ani Wijaya',
      rating: 5,
      date: '2025-06-26',
      comment: 'Kue ini sempurna untuk acara ulang tahun! Rasa dan tampilannya istimewa.',
      product: 'Cake Vanilla Buttercream'
    }
  ]);

  const [showReviewForm, setShowReviewForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    rating: 5,
    comment: '',
    product: 'Croissant Butter Premium'
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmitReview = (e) => {
    e.preventDefault();
    if (formData.name.trim() && formData.comment.trim()) {
      const newReview = {
        id: reviews.length + 1,
        ...formData,
        date: new Date().toISOString().split('T')[0]
      };
      setReviews(prev => [newReview, ...prev]);
      setFormData({
        name: '',
        rating: 5,
        comment: '',
        product: 'Croissant Butter Premium'
      });
      setShowReviewForm(false);
      alert('✓ Review Anda berhasil ditambahkan!');
    } else {
      alert('Silakan isi nama dan komentar review!');
    }
  };

  const renderStars = (rating) => {
    return (
      <span className="star-rating">
        {'★'.repeat(rating)}{'☆'.repeat(5 - rating)}
      </span>
    );
  };

  return (
    <section className="product-review-section">
      <div className="review-container">
        <div className="review-header">
          <h2>⭐ Ulasan Pelanggan</h2>
          <button
            className="btn-add-review"
            onClick={() => setShowReviewForm(!showReviewForm)}
          >
            {showReviewForm ? '✕ Batal' : '+ Tambah Ulasan'}
          </button>
        </div>

        {showReviewForm && (
          <form className="review-form" onSubmit={handleSubmitReview}>
            <div className="form-group">
              <label>Nama Anda:</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Masukkan nama Anda"
                maxLength="50"
              />
            </div>

            <div className="form-group">
              <label>Produk:</label>
              <select
                name="product"
                value={formData.product}
                onChange={handleInputChange}
              >
                <option>Croissant Butter Premium</option>
                <option>Donat Glazed Strawberry</option>
                <option>Roti Gandum Whole Wheat</option>
                <option>Cake Vanilla Buttercream</option>
                <option>Brownies Coklat Legit</option>
              </select>
            </div>

            <div className="form-group">
              <label>Rating:</label>
              <div className="rating-input">
                {[1, 2, 3, 4, 5].map(star => (
                  <button
                    key={star}
                    type="button"
                    className={`star-btn ${formData.rating >= star ? 'active' : ''}`}
                    onClick={() => setFormData(prev => ({ ...prev, rating: star }))}
                  >
                    ★
                  </button>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label>Komentar:</label>
              <textarea
                name="comment"
                value={formData.comment}
                onChange={handleInputChange}
                placeholder="Bagikan pengalaman Anda..."
                maxLength="300"
                rows="4"
              ></textarea>
              <span className="char-count">{formData.comment.length}/300</span>
            </div>

            <button type="submit" className="btn-submit-review">
              Kirim Review
            </button>
          </form>
        )}

        <div className="reviews-list">
          {reviews.length === 0 ? (
            <p className="no-reviews">Belum ada ulasan. Jadilah yang pertama!</p>
          ) : (
            reviews.map(review => (
              <div key={review.id} className="review-item">
                <div className="review-header-item">
                  <div className="reviewer-info">
                    <h4>{review.name}</h4>
                    <span className="review-date">{review.date}</span>
                  </div>
                  <div className="review-rating">
                    {renderStars(review.rating)}
                  </div>
                </div>
                <p className="review-product">Produk: <strong>{review.product}</strong></p>
                <p className="review-comment">{review.comment}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
