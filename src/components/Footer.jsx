import { NavLink } from 'react-router-dom';
import { NAV_LINKS, SOCIAL_LINKS } from '../utils/constants';
import * as LucideIcons from 'lucide-react';

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-neutral-dark text-white py-10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-8">
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold text-primary mb-2">Tentang Aku dan Kamu</h3>
            <p className="text-sm text-neutral-light max-w-sm">
              Membangun jembatan, menghubungkan hati. Kami hadir untuk menciptakan koneksi yang bermakna dan pengalaman tak terlupakan.
            </p>
          </div>

          <nav className="flex flex-col items-center md:items-start gap-2">
            <h4 className="font-semibold text-lg mb-2">Quick Links</h4>
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className="text-neutral-light hover:text-primary transition-colors duration-200"
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          <div className="flex flex-col items-center md:items-start">
            <h4 className="font-semibold text-lg mb-2">Connect With Us</h4>
            <div className="flex gap-4">
              {SOCIAL_LINKS.map((social) => {
                const Icon = LucideIcons[social.icon];
                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="text-neutral-light hover:text-primary transition-colors duration-200"
                  >
                    {Icon && <Icon size={24} />}
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="border-t border-neutral-medium mt-8 pt-8 text-center text-sm text-neutral-light">
          &copy; {year} Tentang Aku dan Kamu. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;