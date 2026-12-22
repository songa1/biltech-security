import React, { useEffect, useRef, useState } from 'react';
import { SERVICE_PAGES, type ServiceSlug } from '../content/servicePages';
import { COMPANY_INFO, SITE_COPY, buildWhatsAppUrl } from '../content/siteContent';
import { CloseIcon, MenuIcon, PhoneIcon, WhatsAppIcon } from './Icons';

interface HeaderProps {
  activeServiceSlug: ServiceSlug | null;
  onNavigateHome: (sectionId?: string) => void;
  onNavigateService: (slug: ServiceSlug) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeServiceSlug,
  onNavigateHome,
  onNavigateService,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  const primaryLine = COMPANY_INFO.phones[0];

  // Track scroll state for subtle shadow
  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Keyboard accessibility: focus trap and Esc key handler for mobile menu
  useEffect(() => {
    if (!isMenuOpen) return;

    const menuEl = mobileMenuRef.current;
    const focusable = menuEl?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );
    const firstEl = focusable?.[0];
    const lastEl = focusable?.[focusable.length - 1];

    firstEl?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
        return;
      }

      if (event.key === 'Tab' && focusable && focusable.length > 0) {
        if (event.shiftKey && document.activeElement === firstEl) {
          event.preventDefault();
          lastEl?.focus();
        } else if (!event.shiftKey && document.activeElement === lastEl) {
          event.preventDefault();
          firstEl?.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  const handleNavClick = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    const sectionId = href.startsWith('#') ? href.slice(1) : undefined;
    setIsMenuOpen(false);
    onNavigateHome(sectionId);
  };

  const handleBrandClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    setIsMenuOpen(false);
    onNavigateHome();
  };

  const handleServiceSelect = (slug: ServiceSlug) => {
    setIsMenuOpen(false);
    onNavigateService(slug);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
    menuButtonRef.current?.focus();
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-shadow duration-200 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]/95 backdrop-blur-sm ${
        isScrolled ? 'shadow-[var(--shadow-header)]' : ''
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Logo & Wordmark */}
        <a
          href="#home"
          onClick={handleBrandClick}
          className="flex items-center gap-2.5 text-base sm:text-lg font-bold tracking-tight text-[var(--text-primary)] whitespace-nowrap shrink-0"
        >
          <img
            src={COMPANY_INFO.logoSrc}
            alt={COMPANY_INFO.logoAlt}
            width={320}
            height={208}
            className="h-9 sm:h-10 w-auto object-contain shrink-0"
          />
          <span>{COMPANY_INFO.brandShort}</span>
        </a>

        {/* Zone 2: Desktop Single-Line Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-[var(--text-secondary)]"
        >
          {SITE_COPY.nav.map((item) => {
            const isActive = activeServiceSlug !== null && item.href === '#services';
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(event) => handleNavClick(event, item.href)}
                className={`py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[var(--text-primary)] hover:underline underline-offset-4 decoration-2 decoration-[var(--color-accent)] ${
                  isActive
                    ? 'text-[var(--text-primary)] underline underline-offset-4 decoration-2 decoration-[var(--color-accent)]'
                    : ''
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={`tel:${primaryLine.tel}`}
            className="hidden md:inline-flex items-center justify-center gap-2 rounded-md bg-[var(--color-accent)] px-4 py-2 text-sm font-semibold text-[var(--color-accent-text)] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[var(--color-accent-hover)]"
          >
            <PhoneIcon className="w-4 h-4" />
            <span>{SITE_COPY.headerCta}</span>
          </a>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation-panel"
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex md:hidden items-center justify-center min-w-[44px] min-h-[44px] rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-subtle)]"
          >
            {isMenuOpen ? <CloseIcon className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Accessible Full-Width Mobile Menu Drawer */}
      {isMenuOpen && (
        <div
          id="mobile-navigation-panel"
          ref={mobileMenuRef}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="md:hidden fixed inset-x-0 top-16 bottom-0 z-50 flex flex-col justify-between bg-[var(--bg-surface)] border-t border-[var(--border-hairline)] px-4 py-6 overflow-y-auto"
        >
          <div className="space-y-6">
            <nav aria-label="Mobile links" className="flex flex-col divide-y divide-[var(--border-hairline)]">
              {SITE_COPY.nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(event) => handleNavClick(event, item.href)}
                  className="flex items-center min-h-[48px] py-2.5 text-base font-semibold text-[var(--text-primary)] hover:text-[var(--color-accent)]"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div>
              <p className="text-xs font-semibold tracking-wide uppercase text-[var(--text-muted)] mb-2">
                Our Systems
              </p>
              <div className="grid grid-cols-1 gap-1.5">
                {SERVICE_PAGES.map((service) => {
                  const active = activeServiceSlug === service.slug;
                  return (
                    <a
                      key={service.slug}
                      href={`/services/${service.slug}`}
                      onClick={(event) => {
                        event.preventDefault();
                        handleServiceSelect(service.slug);
                      }}
                      className={`flex min-h-[44px] w-full items-center rounded-md px-3 text-left text-sm font-semibold transition-colors ${
                        active
                          ? 'bg-[var(--color-accent-tint)] text-[var(--color-accent)]'
                          : 'bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]'
                      }`}
                    >
                      {service.navLabel}
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-[var(--border-hairline)] flex flex-col gap-3">
            <a
              href={buildWhatsAppUrl(primaryLine.whatsappNumber)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsMenuOpen(false)}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-[var(--color-accent)] px-5 py-3 text-base font-semibold text-[var(--color-accent-text)] transition-colors hover:bg-[var(--color-accent-hover)]"
            >
              <WhatsAppIcon className="w-5 h-5" />
              <span>WhatsApp Us</span>
            </a>
            <a
              href={`tel:${primaryLine.tel}`}
              onClick={() => setIsMenuOpen(false)}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-3 text-base font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-subtle)]"
            >
              <PhoneIcon className="w-4 h-4" />
              <span>Call {primaryLine.display}</span>
            </a>
            <button
              type="button"
              onClick={closeMenu}
              className="mt-1 min-h-[44px] w-full text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              Close Menu
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
