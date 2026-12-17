import { Link } from 'react-router-dom';
import { formatPrice } from '../hooks/useCart';
import { getConditionClass } from '../hooks/useProducts';
import UiIcon from '../components/UiIcon';

function CartPage({
  cartItems = [],
  totalItems = 0,
  totalPrice = 0,
  onRemoveFromCart,
  onClearCart,
}) {
  return (
    <section className="cart-page" aria-label="კალათა">
      <div className="section-header">
        <div>
          <h1 className="title-with-icon">
            <UiIcon name="cart" className="ui-icon title-icon" /> კალათა
          </h1>
          <p className="subtitle">არჩეული პროდუქტები: {totalItems} ცალი</p>
        </div>

        <div className="cart-header-actions">
          <Link to="/" className="secondary-btn hero-link-btn">
            კატალოგზე დაბრუნება
          </Link>
          {cartItems.length > 0 && (
            <button
              type="button"
              className="danger-btn"
              onClick={onClearCart}
            >
              კალათის გასუფთავება
            </button>
          )}
        </div>
      </div>

      {cartItems.length === 0 ? (
        <div className="status-box status-empty cart-empty">
          <h2>კალათა ცარიელია</h2>
          <p>დააჭირე „კალათაში დამატება“ ღილაკს სასურველ პროდუქტზე.</p>
          <Link to="/" className="refresh-btn hero-btn">
            პროდუქტების ნახვა
          </Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items-list">
            {cartItems.map((item) => (
              <article key={item._id} className="cart-item">
                <img
                  src={item.image}
                  alt={item.name}
                  className="cart-item-thumb"
                />

                <div className="cart-item-info">
                  <div className="cart-item-title-row">
                    <h3>{item.name}</h3>
                    {item.condition && (
                      <span
                        className={`condition-badge-inline ${getConditionClass(item.condition)}`}
                      >
                        {item.condition}
                      </span>
                    )}
                  </div>
                  <p className="cart-item-unit">
                    ფასი: ${formatPrice(item.price)}
                  </p>
                </div>

                <div className="cart-item-subtotal">
                  ${formatPrice(item.price)}
                </div>

                <button
                  type="button"
                  className="cart-remove-btn"
                  onClick={() => onRemoveFromCart(item._id)}
                  aria-label={`${item.name}-ის წაშლა კალათიდან`}
                  title="კალათიდან წაშლა"
                >
                  ×
                </button>
              </article>
            ))}
          </div>

          <aside className="cart-summary">
            <h3>შეკვეთის შეჯამება</h3>
            <div className="summary-row">
              <span>პროდუქტების რაოდენობა</span>
              <strong>{totalItems}</strong>
            </div>
            <div className="summary-row">
              <span>მიწოდება</span>
              <strong>უფასო</strong>
            </div>
            <div className="summary-divider" />
            <div className="summary-row summary-total">
              <span>სულ გადასახდელი</span>
              <strong>${formatPrice(totalPrice)}</strong>
            </div>
          </aside>
        </div>
      )}
    </section>
  );
}

export default CartPage;
