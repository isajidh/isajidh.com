import { Menu } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import { navigation } from '../../data/siteData';

export function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="brand">
          isajidh.com
        </Link>
        <nav className="nav-desktop" aria-label="Main navigation">
          {navigation.map((item) => (
            <NavLink
              key={item.href}
              to={item.href}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <button className="icon-button" type="button" aria-label="Open menu">
          <Menu size={20} />
        </button>
      </div>
    </header>
  );
}
