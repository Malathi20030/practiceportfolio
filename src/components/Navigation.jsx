import React from 'react';
import { Menu } from 'lucide-react';
import './Navigation.css';

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleScroll = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    } else {
      // Only valid if id is empty or 'top' for 'Back Home' if intended that way, 
      // but let's assume 'home' ID exists on Hero.
      if (id === 'home' || !id) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        setIsMenuOpen(false);
      }
    }
  };

  const menuItems = [
    { label: 'Proficiencies', id: 'proficiencies' },
    { label: 'Work', id: 'work' },
    { label: 'Education', id: 'education' },
    { label: 'Certificates', id: 'certificates' },
    { label: 'Projects', id: 'projects' },
    { label: 'Contact', id: 'contact' },
    { label: 'Back Home', id: 'home' },
  ];

  return (
    <>
      <nav className="navigation">
        <div className="container nav-container">
          <div className="nav-logo">Jake Smith's Resume</div>
          <button className="nav-button" onClick={toggleMenu} style={{ zIndex: 60 }}>
            <Menu className="nav-icon" strokeWidth={1.5} />
            <span>{isMenuOpen ? 'Close' : 'Menu'}</span>
          </button>
        </div>
      </nav>

      {/* Menu Overlay */}
      <div className={`menu-overlay ${isMenuOpen ? 'open' : ''}`}>
        <div className="menu-content">
          {menuItems.map((item) => (
            <button
              key={item.label}
              className="menu-item"
              onClick={() => handleScroll(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </>
  );
};

export default Navigation;
