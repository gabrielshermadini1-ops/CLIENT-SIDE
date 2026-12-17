import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import axios from 'axios';
import { getProductById } from '../api/products';
import { formatPrice } from '../hooks/useCart';
import { getConditionClass } from '../hooks/useProducts';
import ScoreIcon from '../components/ScoreIcon';
import UiIcon from '../components/UiIcon';
import {
  calculateAverageScore,
  getValidScore,
  SCORE_CATEGORIES,
} from '../utils/compareUtils';

function ProductDetailsPage({
  token = '',
  cartItems = [],
  justAddedId = null,
  onAddToCart,
}) {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  const handleRetry = () => {
    setLoading(true);
    setError('');
    setReloadKey((prev) => prev + 1);
  };

  useEffect(() => {
    const controller = new AbortController();

    async function loadProduct() {
      try {
        const response = await getProductById(id, token, {
          signal: controller.signal,
        });
        setProduct(response.data);
      } catch (err) {
        if (axios.isCancel(err) || err.name === 'CanceledError') {
          return;
        }
        const message =
          err.response?.data?.message ||
          err.message ||
          'პროდუქტის ჩატვირთვა ვერ მოხერხდა';
        setError(message);
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadProduct();

    return () => {
      controller.abort();
    };
  }, [id, token, reloadKey]);

  if (loading) {
    return (
      <section className="details-page">
        <div className="status-box" aria-live="polite">
          <div className="spinner" aria-hidden="true" />
          <p>პროდუქტის დეტალები იტვირთება...</p>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="details-page">
        <div className="status-box status-error" role="alert">
          <h2>შეცდომა</h2>
          <p>{error}</p>
          <div className="details-error-actions">
            <button type="button" className="retry-btn" onClick={handleRetry}>
              თავიდან ცდა
            </button>
            <Link to="/" className="secondary-btn hero-link-btn">
              კატალოგზე დაბრუნება
            </Link>
          </div>
        </div>
      </section>
    );
  }

  if (!product) {
    return (
      <section className="details-page">
        <div className="status-box status-empty">
          <h2>პროდუქტი ვერ მოიძებნა</h2>
          <Link to="/" className="refresh-btn hero-btn">
            კატალოგზე დაბრუნება
          </Link>
        </div>
      </section>
    );
  }

  const isInCart = cartItems.some((item) => item._id === product._id);
  const isJustAdded = justAddedId === product._id;
  const averageScore = calculateAverageScore(product);

  return (
    <section className="details-page" aria-label={product.name}>
      <div className="details-breadcrumb">
        <Link to="/" className="secondary-btn hero-link-btn">
          ← კატალოგზე დაბრუნება
        </Link>
      </div>

      <div className="details-card">
        <div className="details-image-wrap">
          <img
            src={product.image}
            alt={product.name}
            className="details-image"
          />
          <span
            className={`condition-badge ${getConditionClass(product.condition)}`}
          >
            {product.condition}
          </span>
        </div>

        <div className="details-info">
          <span className="product-category">
            მდგომარეობა: {product.condition}
          </span>
          <h1>{product.name}</h1>
          <div className="details-price-row">
            <span className="details-price">${formatPrice(product.price)}</span>
            {averageScore !== null && (
              <span className="details-avg-badge title-with-icon">
                <UiIcon name="star" /> საერთო ქულა: {averageScore} / 10
              </span>
            )}
          </div>

          <div className="details-block">
            <h3>აღწერა</h3>
            <p>{product.description}</p>
          </div>

          <div className="details-block">
            <h3>ტექნიკური მახასიათებლები</h3>
            <p className="details-specs-box">{product.specs}</p>
          </div>

          <div className="details-actions">
            <button
              type="button"
              className={
                isJustAdded || isInCart
                  ? 'add-to-cart-btn added details-cart-btn'
                  : 'add-to-cart-btn details-cart-btn'
              }
              onClick={() => onAddToCart?.(product)}
              disabled={isInCart && !isJustAdded}
            >
              {isJustAdded
                ? '✓ დაემატა კალათაში'
                : isInCart
                  ? '✓ უკვე კალათაშია'
                  : 'კალათაში დამატება'}
            </button>

            <Link to="/cart" className="secondary-btn hero-link-btn">
              კალათის ნახვა
            </Link>
          </div>
        </div>
      </div>

      {product.scores && (
        <section className="details-scores-section">
          <h2 className="section-title">დეტალური შეფასებები (Scores)</h2>
          <div className="details-scores-grid">
            {SCORE_CATEGORIES.map(({ key, label }) => {
              const score = getValidScore(product.scores, key);
              return (
                <div key={key} className="details-score-card" title={label}>
                  <div className="details-score-top">
                    <ScoreIcon categoryKey={key} label={label} />
                    <strong>{score !== null ? `${score} / 10` : '—'}</strong>
                  </div>
                  <div className="score-bar-track" aria-hidden="true">
                    <div
                      className="score-bar-fill winner"
                      style={{ width: `${score !== null ? score * 10 : 0}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </section>
  );
}

export default ProductDetailsPage;
