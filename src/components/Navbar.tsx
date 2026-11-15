import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useCms } from '../context/CmsContext';

export const Navbar: React.FC = () => {
  const { data } = useCms();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, (window.scrollY / docHeight) * 100) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { label: 'Home', to: '/' },
    { label: 'About', to: '/about' },
    { label: 'Our Journey', to: '/journey' },
    { label: 'Gallery', to: '/gallery' },
    { label: 'Project', to: '/project' },
  ];

  const brandName = data?.ngoProfile?.name || "People's Peace Foundation";
  const logoUrl = data?.siteSettings?.logoUrl;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${
        scrolled || mobileOpen
          ? 'bg-[#F7F5ED]/95 backdrop-blur-md border-b border-[#173D32]/10'
          : 'bg-[#F7F5ED]/75 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div
        className="h-[2px] bg-[#B99A62] transition-[width] duration-150 ease-out"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />
      <div className="max-w-[1280px] mx-auto px-5 md:px-10 h-16 md:h-20 flex items-center justify-between gap-8">
        <Link
          to="/"
          className="flex items-center gap-3 text-[#173D32] font-serif text-lg md:text-xl font-semibold tracking-tight whitespace-nowrap shrink-0"
        >
          {logoUrl ? (
            <span className="w-10 h-10 rounded-full bg-white overflow-hidden flex items-center justify-center border border-[#B99A62]/60 shrink-0">
              <img
                src={logoUrl}
                alt={brandName}
                className="w-full h-full object-cover scale-[1.4]"
              />
            </span>
          ) : (
            <span
              className="w-9 h-9 rounded-full bg-[#173D32] text-[#F7F5ED] flex items-center justify-center border border-[#B99A62]/60 shrink-0"
              aria-hidden="true"
            >
              <svg
                viewBox="0 0 32 32"
                fill="none"
                className="w-5 h-5"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M16 26C16 26 8 20.5 8 13.5C8 9.5 11.2 6.5 16 6.5C20.8 6.5 24 9.5 24 13.5C24 20.5 16 26 16 26Z"
                  stroke="#B99A62"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M16 11V21M16 15.5C13.5 15.5 11.5 13.8 11.5 11.8M16 17.5C18.5 17.5 20.5 15.8 20.5 13.8"
                  stroke="#F7F5ED"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          )}
          <span>{brandName}</span>
        </Link>

        <nav
          className="hidden lg:flex items-center gap-7"
          aria-label="Primary Navigation"
        >
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `text-sm font-medium whitespace-nowrap shrink-0 transition-colors py-1 border-b-2 ${
                  isActive
                    ? 'text-[#173D32] border-[#173D32]'
                    : 'text-[#292D29]/75 border-transparent hover:text-[#173D32] hover:border-[#B99A62]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/journey"
            className="hidden sm:inline-flex items-center px-4 py-2 text-xs md:text-sm font-medium bg-[#173D32] text-[#F7F5ED] rounded-lg hover:bg-[#344B37] transition-colors whitespace-nowrap shrink-0"
          >
            Field Journal
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2.5 rounded-lg text-[#173D32] hover:bg-[#173D32]/10 transition-colors"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-[#F7F5ED] border-t border-[#173D32]/10 px-5 py-5 space-y-1">
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `block px-3 py-3 rounded-lg text-base font-medium transition-colors ${
                  isActive
                    ? 'bg-[#173D32] text-[#F7F5ED]'
                    : 'text-[#292D29] hover:bg-[#E9E3D5]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  );
};
