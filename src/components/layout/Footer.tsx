import { navigation } from '../../data/siteData';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <p className="footer-title">isajidh.com</p>
          <p className="footer-text">A reusable, content-driven portfolio template.</p>
        </div>
        <div className="footer-links">
          {navigation.map((item) => (
            <a key={item.href} href={item.href} className="footer-link">
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
