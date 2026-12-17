import { useCallback, useEffect, useState } from 'react';
import { Navigate, NavLink, Route, Routes } from 'react-router-dom';
import { setUnauthorizedHandler } from './api/axios';
import { formatPrice, useCart } from './hooks/useCart';
import ProductsPage from './pages/ProductsPage';
import ProductDetailsPage from './pages/ProductDetailsPage';
import ManageProductsPage from './pages/ManageProductsPage';
import CartPage from './pages/CartPage';
import ComparePage from './pages/ComparePage';
import AboutPage from './pages/AboutPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ProtectedRoute from './components/ProtectedRoute';
import Footer from './components/Footer';
import AiChatWidget from './components/AiChatWidget';
import ToliLogo from './components/ToliLogo';
import UiIcon from './components/UiIcon';
import './App.css';

function getInitialTheme() {
  const saved = localStorage.getItem('theme');
  if (saved === 'light' || saved === 'dark') {
    return saved;
  }
  if (
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-color-scheme: dark)').matches
  ) {
    return 'dark';
  }
  return 'light';
}

function getInitialAuth() {
  const token = localStorage.getItem('token') || '';
  const rawUser = localStorage.getItem('user');
  let user = null;

  if (rawUser) {
    try {
      user = JSON.parse(rawUser);
    } catch {
      user = null;
    }
  }

  return { token, user };
}

function App() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [searchQuery, setSearchQuery] = useState('');
  const [auth, setAuth] = useState(getInitialAuth);
  const [menuOpen, setMenuOpen] = useState(false);
  const {
    cartItems,
    totalItems,
    totalPrice,
    justAddedId,
    cartPulse,
    addToCart,
    removeFromCart,
    clearCart,
  } = useCart();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const isAdmin = Boolean(auth.token && auth.user?.role === 'admin');

  const handleLogin = (token, user) => {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
    setAuth({ token, user });
  };

  const handleLogout = useCallback(() => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setAuth({ token: '', user: null });
    setMenuOpen(false);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    setUnauthorizedHandler(handleLogout);
    return () => setUnauthorizedHandler(null);
  }, [handleLogout]);

  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="container header-top">
          <NavLink to="/" className="brand">
            <ToliLogo />
          </NavLink>

          <div className="search-box" role="search">
            <input
              type="search"
              className="search-input"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="მოძებნე პროდუქტი სახელით..."
              aria-label="პროდუქტების ძებნა სახელით"
            />
            {searchQuery ? (
              <button
                type="button"
                className="search-clear-btn"
                onClick={() => setSearchQuery('')}
                aria-label="ძებნის გასუფთავება"
              >
                ×
              </button>
            ) : (
              <span className="search-icon" aria-hidden="true">
                <UiIcon name="search" />
              </span>
            )}
          </div>

          <div className="header-actions">
            <NavLink
              to="/cart"
              onClick={closeMenu}
              className={cartPulse ? 'header-cart-btn pulse' : 'header-cart-btn'}
              aria-label="კალათის გვერდზე გადასვლა"
            >
              <span className="cart-icon" aria-hidden="true">
                <UiIcon name="cart" />
              </span>
              <span className="cart-count-badge">{totalItems}</span>
              <span className="cart-total-label">${formatPrice(totalPrice)}</span>
            </NavLink>

            <button
              type="button"
              className="theme-toggle-btn"
              onClick={toggleTheme}
              aria-label={
                theme === 'dark' ? 'დღის რეჟიმზე გადართვა' : 'ღამის რეჟიმზე გადართვა'
              }
            >
              <UiIcon name={theme === 'dark' ? 'sun' : 'moon'} />
              <span className="theme-label">
                {theme === 'dark' ? ' Day' : ' Night'}
              </span>
            </button>

            <button
              type="button"
              className="menu-toggle-btn"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label="მენიუს გახსნა/დახურვა"
            >
              {menuOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>

        <nav
          className={menuOpen ? 'accent-navbar open' : 'accent-navbar'}
          aria-label="მთავარი ნავიგაცია"
        >
          <div className="container nav-inner">
            <div className="nav-links">
              <NavLink
                to="/"
                end
                onClick={closeMenu}
                className={({ isActive }) =>
                  isActive ? 'nav-link active' : 'nav-link'
                }
              >
                პროდუქტები
              </NavLink>
              <NavLink
                to="/about"
                onClick={closeMenu}
                className={({ isActive }) =>
                  isActive ? 'nav-link active' : 'nav-link'
                }
              >
                ჩვენ შესახებ
              </NavLink>
              <NavLink
                to="/cart"
                onClick={closeMenu}
                className={({ isActive }) =>
                  isActive ? 'nav-link active' : 'nav-link'
                }
              >
                კალათა ({totalItems})
              </NavLink>
              {isAdmin && (
                <NavLink
                  to="/manage"
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    isActive ? 'nav-link active' : 'nav-link'
                  }
                >
                  პროდუქტების მართვა
                </NavLink>
              )}
            </div>

            <div className="nav-auth">
              {auth.token ? (
                <>
                  <span className="nav-user-email">
                    {auth.user?.email || 'ავტორიზებული'}
                    {isAdmin ? ' (Admin)' : ''}
                  </span>
                  <button
                    type="button"
                    className="nav-logout-btn"
                    onClick={handleLogout}
                  >
                    გასვლა
                  </button>
                </>
              ) : (
                <>
                  <NavLink
                    to="/login"
                    onClick={closeMenu}
                    className={({ isActive }) =>
                      isActive ? 'nav-link active' : 'nav-link'
                    }
                  >
                    შესვლა
                  </NavLink>
                  <NavLink
                    to="/register"
                    onClick={closeMenu}
                    className={({ isActive }) =>
                      isActive ? 'nav-link active' : 'nav-link'
                    }
                  >
                    რეგისტრაცია
                  </NavLink>
                </>
              )}
            </div>
          </div>
        </nav>
      </header>

      <main className="container app-container">
        <Routes>
          <Route
            path="/"
            element={
              <ProductsPage
                isAuthenticated={Boolean(auth.token)}
                isAdmin={isAdmin}
                searchQuery={searchQuery}
                onClearSearch={() => setSearchQuery('')}
                cartItems={cartItems}
                justAddedId={justAddedId}
                onAddToCart={addToCart}
              />
            }
          />
          <Route
            path="/products/:id"
            element={
              <ProtectedRoute
                token={auth.token}
                redirectTo="/login"
                redirectState={{
                  message:
                    'პროდუქტის დეტალური გვერდის სანახავად გთხოვთ გაიაროთ ავტორიზაცია.',
                }}
              >
                <ProductDetailsPage
                  token={auth.token}
                  cartItems={cartItems}
                  justAddedId={justAddedId}
                  onAddToCart={addToCart}
                />
              </ProtectedRoute>
            }
          />
          <Route
            path="/cart"
            element={
              <ProtectedRoute
                token={auth.token}
                redirectTo="/register"
                redirectState={{
                  authRequiredMessage:
                    'კალათის გამოსაყენებლად საჭიროა რეგისტრაცია.',
                }}
              >
                <CartPage
                  cartItems={cartItems}
                  totalItems={totalItems}
                  totalPrice={totalPrice}
                  onRemoveFromCart={removeFromCart}
                  onClearCart={clearCart}
                />
              </ProtectedRoute>
            }
          />
          <Route
            path="/manage"
            element={
              <ProtectedRoute
                token={auth.token}
                user={auth.user}
                requiredRole="admin"
              >
                <ManageProductsPage
                  token={auth.token}
                  searchQuery={searchQuery}
                  onClearSearch={() => setSearchQuery('')}
                />
              </ProtectedRoute>
            }
          />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/compare" element={<ComparePage />} />
          <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer
        isAuthenticated={Boolean(auth.token)}
        isAdmin={isAdmin}
      />

      <AiChatWidget
        isAuthenticated={Boolean(auth.token)}
        token={auth.token}
      />
    </div>
  );
}

export default App;
