import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavItem {
  label: string;
  sectionId: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'About', sectionId: 'about' },
  { label: 'Projects', sectionId: 'projects' },
  { label: 'Connect', sectionId: 'connect' },
  { label: 'Contact', sectionId: 'contact' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 60;
      setScrolled((prev) => (prev !== next ? next : prev));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    setMenuOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollToTop = () => {
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-border bg-surface/92 shadow-[0_4px_20px_rgba(0,0,0,0.3)] backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex w-full items-center justify-between px-5 py-3.5 md:px-12"
      >
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll to top"
          className="bg-primary-gradient bg-clip-text text-[22px] font-extrabold tracking-[-0.5px] text-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-flutter-blue-light rounded"
        >
          M&lt;/&gt;
        </button>

        {/* Desktop Links */}
        <ul className="hidden items-center md:flex">
          {NAV_ITEMS.map((item) => (
            <li key={item.sectionId}>
              <button
                type="button"
                onClick={() => scrollToSection(item.sectionId)}
                className="group flex flex-col items-center px-4 py-1 text-sm font-medium text-text-secondary transition-colors duration-200 hover:text-flutter-blue-light focus-visible:outline-none focus-visible:text-flutter-blue-light"
              >
                <span>{item.label}</span>
                <span className="mt-0.5 h-0.5 w-0 rounded-full bg-primary-gradient transition-all duration-200 group-hover:w-5" />
              </button>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Button & Dropdown */}
        <div className="relative flex flex-col items-end md:hidden">
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className={`flex h-11 w-11 items-center justify-center rounded-[10px] border transition-colors ${
              menuOpen
                ? 'border-flutter-blue-light/50 bg-flutter-blue-dark/20 text-flutter-blue-light'
                : 'border-border bg-surface-elevated text-text-primary'
            } focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-flutter-blue-light`}
          >
            {menuOpen ? <X className="h-[22px] w-[22px]" /> : <Menu className="h-[22px] w-[22px]" />}
          </button>

          {menuOpen && (
            <div className="absolute right-0 top-[54px] rounded-2xl border border-border bg-surface-elevated px-4 py-3 shadow-[0_8px_24px_rgba(0,0,0,0.5)]">
              <ul className="flex flex-col">
                {NAV_ITEMS.map((item) => (
                  <li key={item.sectionId}>
                    <button
                      type="button"
                      onClick={() => scrollToSection(item.sectionId)}
                      className="w-[140px] rounded-lg px-3 py-2.5 text-left text-[15px] font-semibold text-text-primary transition-colors hover:bg-flutter-blue-dark/15 hover:text-flutter-blue-light focus-visible:outline-none focus-visible:text-flutter-blue-light"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
};
