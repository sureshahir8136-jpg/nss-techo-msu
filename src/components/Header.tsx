import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Mail, Instagram, Youtube } from 'lucide-react';
import { MsuBarodaLogoSlot, NssTechoLogoSlot } from './BrandLogos';
import { CONTACT_INFO, SITE_INFO } from '../data/siteData';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Events', to: '/events' },
  { label: 'Team', to: '/team' },
  { label: 'Contact', to: '/contact' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-50 transition-colors duration-200">
      {/* Slim Desktop Institutional Utility Strip */}
      <div className="hidden md:block bg-[#0B1F46] text-sky-100/90 border-b border-white/10">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4 text-xs">
          <p className="truncate font-medium">
            Faculty of Technology &amp; Engineering · {SITE_INFO.universityName}, Vadodara
          </p>
          <div className="flex items-center gap-5 shrink-0">
            <a
              href={`mailto:${CONTACT_INFO.emailPlaceholder}`}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors whitespace-nowrap"
            >
              <Mail className="h-3.5 w-3.5 text-[#42C6D9]" />
              <span>{CONTACT_INFO.emailPlaceholder}</span>
            </a>
            {CONTACT_INFO.socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors whitespace-nowrap"
                aria-label={`${social.label} (${social.handle})`}
              >
                {social.label === 'YouTube' ? (
                  <Youtube className="h-3.5 w-3.5 text-[#42C6D9]" />
                ) : (
                  <Instagram className="h-3.5 w-3.5 text-[#42C6D9]" />
                )}
                <span>{social.label}</span>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="glass-nav">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <div className="flex min-h-[70px] lg:min-h-[82px] py-2 items-center justify-between gap-4 lg:gap-6">
            {/* Zone 1: Prominent NSS Techo Logo + Wordmark */}
            <Link
              to="/"
              className="flex items-center gap-2 sm:gap-2.5 lg:gap-3 shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1769D2] rounded-lg py-1"
              aria-label="National Service Scheme – Faculty of Technology and Engineering, The Maharaja Sayajirao University of Baroda Home"
            >
              <NssTechoLogoSlot size="sm" variant="light" />
              <div className="flex flex-col leading-tight">
                <span className="font-display text-[13.5px] sm:text-[15.5px] xl:text-[17px] font-bold tracking-tight text-[#0B1F46] whitespace-nowrap shrink-0">
                  National Service Scheme
                </span>
                <span className="hidden sm:block text-[10px] font-semibold text-[#1769D2] leading-[1.3] mt-0.5">
                  Faculty of Technology and Engineering
                  <br />
                  The Maharaja Sayajirao University of Baroda
                </span>
              </div>
            </Link>

            {/* Zone 2: Desktop Single-Line Navigation (visible from 1024px+ laptop/desktop) */}
            <nav
              aria-label="Primary Navigation"
              className="hidden lg:flex items-center gap-3.5 xl:gap-6 text-[13px] xl:text-[14px] font-medium"
            >
              {NAV_ITEMS.map((item) => {
                const isHashItem = item.to.includes('#');
                const active = isHashItem
                  ? `${location.pathname}${location.hash}` === item.to
                  : item.to === '/'
                    ? location.pathname === '/' && !location.hash
                    : location.pathname === item.to && !location.hash;

                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className={`relative py-2 whitespace-nowrap shrink-0 transition-colors duration-150 ${
                      active
                        ? 'text-[#1769D2] font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-[#1769D2] after:rounded-full'
                        : 'text-[#0B1F46]/75 hover:text-[#1769D2]'
                    }`}
                  >
                    {item.label}
                  </NavLink>
                );
              })}
            </nav>

            {/* Zone 3: Balanced MSU Logo + Mobile/Tablet Drawer Trigger */}
            <div className="flex items-center gap-3 shrink-0">
              <div className="hidden sm:flex items-center">
                <MsuBarodaLogoSlot size="sm" variant="light" />
              </div>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-expanded={mobileOpen}
                aria-controls="mobile-navigation-drawer"
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#1769D2]/20 bg-white/75 text-[#0B1F46] transition-colors hover:bg-[#EAF4FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1769D2]"
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Responsive Mobile & Tablet Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="lg:hidden border-t border-[#1769D2]/12 bg-white/95 backdrop-blur-xl shadow-lg"
        >
          <div className="mx-auto max-w-[1360px] px-4 sm:px-6 py-4 space-y-2">
            <div className="flex items-center justify-between pb-3 mb-2 border-b border-[#0B1F46]/10 sm:hidden">
              <span className="text-xs font-medium text-[#0B1F46]/70">
                The Maharaja Sayajirao University of Baroda
              </span>
              <MsuBarodaLogoSlot size="sm" variant="light" />
            </div>

            <nav aria-label="Mobile Navigation" className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {NAV_ITEMS.map((item) => {
                const isHashItem = item.to.includes('#');
                const active = isHashItem
                  ? `${location.pathname}${location.hash}` === item.to
                  : item.to === '/'
                    ? location.pathname === '/' && !location.hash
                    : location.pathname === item.to && !location.hash;

                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className={`flex items-center min-h-[44px] rounded-xl px-4 py-2.5 text-[15px] font-medium transition-colors ${
                      active
                        ? 'bg-[#EAF4FF] text-[#1769D2] font-semibold'
                        : 'text-[#0B1F46]/85 hover:bg-[#EAF4FF]/60 hover:text-[#1769D2]'
                    }`}
                  >
                    {item.label}
                  </NavLink>
                );
              })}
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
