import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../utils/constants';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-40">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-primary hover:text-primary-dark transition-colors duration-200">
          Tentang Aku dan Kamu
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-6">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `nav-link ${isActive ? 'active' : ''}`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button onClick={toggleMenu} className="text-neutral-dark focus:outline-none focus:ring-2 focus:ring-primary rounded-md p-2">
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="md:hidden fixed inset-0 bg-white bg-opacity-95 z-30 flex flex-col items-center justify-center space-y-6 animate-fade-in">
          <button onClick={toggleMenu} className="absolute top-4 right-4 text-neutral-dark focus:outline-none focus:ring-2 focus:ring-primary rounded-md p-2">
            <X size={32} />
          </button>
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              onClick={toggleMenu} // Close menu on link click
              className={({ isActive }) =>
                `text-3xl font-semibold py-2 ${isActive ? 'text-primary-dark' : 'text-neutral-dark'} hover:text-primary transition-colors duration-200`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>
      )}
    </nav>
  );
}

export default Navbar;