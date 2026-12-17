import { Link } from 'react-router-dom';
import ToliLogo from './ToliLogo';

function Footer({ isAuthenticated, isAdmin }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand-col">
          <Link to="/" className="brand">
            <ToliLogo />
          </Link>
          <p className="footer-desc">
            Smart Choices. Better Phones. ქართული ციფრული პლატფორმა მეორადი
            სმარტფონების გამჭვირვალე და სანდო არჩევანისთვის.
          </p>
          <div className="footer-partner-wrap">
            <img
              src="/tbc-logo.png"
              alt="თიბისი • TBC"
              className="footer-partner-logo"
            />
          </div>
        </div>

        <div className="footer-col">
          <h3>ნავიგაცია</h3>
          <ul className="footer-links">
            <li>
              <Link to="/">პროდუქტები</Link>
            </li>
            <li>
              <Link to="/about">ჩვენ შესახებ</Link>
            </li>
            <li>
              <Link to="/cart">კალათა</Link>
            </li>
            {isAdmin && (
              <li>
                <Link to="/manage">პროდუქტების მართვა</Link>
              </li>
            )}
            {!isAuthenticated && (
              <>
                <li>
                  <Link to="/login">შესვლა</Link>
                </li>
                <li>
                  <Link to="/register">რეგისტრაცია</Link>
                </li>
              </>
            )}
          </ul>
        </div>

        <div className="footer-col">
          <h3>კონტაქტი</h3>
          <ul className="footer-info">
            <li>თბილისი, საქართველო</li>
            <li>support@toli.ge</li>
            <li>ორშ – კვი: 10:00 – 20:00</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <span>© {currentYear} TOLI. ყველა უფლება დაცულია.</span>
          <span>Technology. Transparency. Trust.</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
