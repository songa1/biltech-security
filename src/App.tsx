import React, { useCallback, useEffect, useState } from 'react';
import { Header } from './components/Header';
import {
  ArrowRightIcon,
  BellIcon,
  CheckmarkIcon,
  ClockIcon,
  InstagramIcon,
  MailIcon,
  PhoneIcon,
  ShieldIcon,
  TikTokIcon,
  WhatsAppIcon,
  WrenchIcon,
  XSocialIcon,
} from './components/Icons';
import { Lightbox } from './components/Lightbox';
import { ServicePage, renderServiceIcon } from './components/ServicePage';
import { VisualSlot } from './components/VisualSlot';
import { SERVICE_PAGES, getServiceBySlug, type ServiceSlug } from './content/servicePages';
import {
  COMPANY_INFO,
  SITE_COPY,
  WHATSAPP_DEFAULT_MESSAGE,
  buildWhatsAppUrl,
} from './content/siteContent';

const DEFAULT_TITLE = 'BILTECH SECURITY LTD | Fire Safety & Security Systems in Rwanda';

function parseServiceFromLocation(): ServiceSlug | null {
  if (typeof window === 'undefined') return null;

  // Primary: clean path URL (/services/:slug)
  const pathMatch = window.location.pathname.match(/^\/services\/([a-z0-9-]+)\/?$/);
  if (pathMatch) {
    const service = getServiceBySlug(pathMatch[1]);
    if (service) return service.slug;
  }

  // Backward compatibility: legacy hash URL (#/services/:slug)
  const hashMatch = window.location.hash.match(/^#\/services\/([a-z0-9-]+)$/);
  if (hashMatch) {
    const service = getServiceBySlug(hashMatch[1]);
    if (service) return service.slug;
  }

  return null;
}

function renderFeatureIcon(icon: 'shield' | 'wrench' | 'checkmark' | 'clock' | 'bell') {
  switch (icon) {
    case 'shield':
      return <ShieldIcon className="w-5 h-5 text-[var(--color-accent)]" />;
    case 'wrench':
      return <WrenchIcon className="w-5 h-5 text-[var(--color-accent)]" />;
    case 'checkmark':
      return <CheckmarkIcon className="w-5 h-5 text-[var(--color-accent)]" />;
    case 'clock':
      return <ClockIcon className="w-5 h-5 text-[var(--color-accent)]" />;
    case 'bell':
      return <BellIcon className="w-5 h-5 text-[var(--color-accent)]" />;
  }
}

function renderSocialIcon(id: string) {
  switch (id) {
    case 'x':
      return <XSocialIcon className="w-5 h-5" />;
    case 'instagram':
      return <InstagramIcon className="w-5 h-5" />;
    case 'tiktok':
      return <TikTokIcon className="w-5 h-5" />;
    default:
      return null;
  }
}

export default function App() {
  const [activeServiceSlug, setActiveServiceSlug] = useState<ServiceSlug | null>(() =>
    parseServiceFromLocation()
  );
  const [teamLightboxIndex, setTeamLightboxIndex] = useState<number | null>(null);

  const primaryLine = COMPANY_INFO.phones[0];
  const emailAddress = `${COMPANY_INFO.emailUser}@${COMPANY_INFO.emailDomain}`;
  const currentYear = new Date().getFullYear();

  const activeService = activeServiceSlug ? getServiceBySlug(activeServiceSlug) ?? null : null;

  // Sync browser navigation (back/forward buttons and direct clean or legacy hash links)
  useEffect(() => {
    const handleRouteChange = () => {
      setActiveServiceSlug(parseServiceFromLocation());
    };

    // Upgrade legacy #/services/:slug links cleanly in the address bar on load
    const legacyMatch = window.location.hash.match(/^#\/services\/([a-z0-9-]+)$/);
    if (legacyMatch && getServiceBySlug(legacyMatch[1])) {
      window.history.replaceState(null, '', `/services/${legacyMatch[1]}`);
    }

    window.addEventListener('popstate', handleRouteChange);
    window.addEventListener('hashchange', handleRouteChange);
    return () => {
      window.removeEventListener('popstate', handleRouteChange);
      window.removeEventListener('hashchange', handleRouteChange);
    };
  }, []);

  // Update page title when navigating between home and system pages
  useEffect(() => {
    if (activeService) {
      document.title = `${activeService.title} | ${COMPANY_INFO.legalName}`;
    } else {
      document.title = DEFAULT_TITLE;
    }
  }, [activeService]);

  // Lightweight scroll-reveal observer for homepage sections
  useEffect(() => {
    if (activeService) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const targets = document.querySelectorAll<HTMLElement>('.reveal');

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -24px 0px' }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [activeService]);

  const navigateToService = useCallback((slug: ServiceSlug) => {
    setTeamLightboxIndex(null);
    const nextPath = `/services/${slug}`;
    if (window.location.pathname !== nextPath || window.location.hash) {
      window.history.pushState(null, '', nextPath);
    }
    setActiveServiceSlug(slug);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const navigateHome = useCallback((sectionId?: string) => {
    setTeamLightboxIndex(null);
    setActiveServiceSlug(null);

    const targetUrl = sectionId && sectionId !== 'home' ? `/#${sectionId}` : '/';
    if (`${window.location.pathname}${window.location.hash}` !== targetUrl) {
      window.history.pushState(null, '', targetUrl);
    }

    if (sectionId && sectionId !== 'home') {
      requestAnimationFrame(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const floatingWhatsAppMessage = activeService
    ? activeService.whatsappMessage
    : WHATSAPP_DEFAULT_MESSAGE;

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      {/* Accessible Skip Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-[var(--color-navy)] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Header
        activeServiceSlug={activeServiceSlug}
        onNavigateHome={navigateHome}
        onNavigateService={navigateToService}
      />

      <main id="main-content" className="flex-1">
        {activeService ? (
          <ServicePage
            key={activeService.slug}
            service={activeService}
            onNavigateHome={navigateHome}
            onNavigateService={navigateToService}
          />
        ) : (
          <>
            {/* ================================================================
                HERO SECTION
                ================================================================ */}
            <section
              id="home"
              className="hero-backdrop border-b border-[var(--border-hairline)] py-12 sm:py-16 lg:py-20"
            >
              <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
                  {/* Left Column: Primary Copy & Direct Actions */}
                  <div className="lg:col-span-7 flex flex-col justify-center">
                    <p className="text-sm font-semibold text-[var(--color-accent)] mb-3">
                      {COMPANY_INFO.legalName} · {COMPANY_INFO.country}
                    </p>

                    <h1 className="heading-hero font-bold text-[var(--text-primary)] max-w-2xl">
                      {SITE_COPY.hero.headline}
                    </h1>

                    <p className="mt-5 text-base sm:text-lg text-[var(--text-secondary)] max-w-xl leading-relaxed">
                      {SITE_COPY.hero.subheadline}
                    </p>

                    {/* Direct Conversion Buttons (Zero Forms) */}
                    <div className="mt-8 flex flex-wrap items-center gap-3.5">
                      <a
                        href={buildWhatsAppUrl(primaryLine.whatsappNumber)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[var(--color-accent)] px-6 py-3 text-base font-semibold text-[var(--color-accent-text)] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[var(--color-accent-hover)]"
                      >
                        <WhatsAppIcon className="w-5 h-5" />
                        <span>{SITE_COPY.hero.primaryWhatsAppLabel}</span>
                      </a>

                      <a
                        href={`tel:${primaryLine.tel}`}
                        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-6 py-3 text-base font-semibold text-[var(--text-primary)] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[var(--bg-subtle)]"
                      >
                        <PhoneIcon className="w-4 h-4" />
                        <span>{SITE_COPY.hero.primaryCallLabel}</span>
                      </a>

                      <a
                        href="#services"
                        onClick={(event) => {
                          event.preventDefault();
                          navigateHome('services');
                        }}
                        className="inline-flex min-h-[44px] items-center gap-1.5 px-2 py-2 text-base font-semibold text-[var(--text-primary)] whitespace-nowrap shrink-0 hover:text-[var(--color-accent)] transition-colors duration-150"
                      >
                        <span>{SITE_COPY.hero.secondaryLinkLabel}</span>
                        <ArrowRightIcon className="w-4 h-4" />
                      </a>
                    </div>

                    {/* Unboxed Trust Strip */}
                    <div
                      aria-label="Core service areas"
                      className="mt-8 pt-6 border-t border-[var(--border-hairline)] flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm font-medium text-[var(--text-secondary)]"
                    >
                      {SITE_COPY.hero.trustPoints.map((point, index) => (
                        <React.Fragment key={point}>
                          <span>{point}</span>
                          {index < SITE_COPY.hero.trustPoints.length - 1 && (
                            <span aria-hidden="true" className="text-[var(--text-muted)]">
                              ·
                            </span>
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>

                  {/* Right Column: Hero Visual Frame */}
                  <div className="lg:col-span-5 flex">
                    <div className="w-full overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-[var(--shadow-card)]">
                      <VisualSlot
                        src={SITE_COPY.hero.imageSrc}
                        alt={SITE_COPY.hero.imageAlt}
                        width={1080}
                        height={810}
                        priority
                        className="h-64 sm:h-80 lg:h-full w-full object-cover object-top"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* ================================================================
                SYSTEMS & SERVICES DIRECTORY (CLICKABLE DEDICATED PAGES)
                ================================================================ */}
            <section
              id="services"
              className="py-16 sm:py-20 bg-[var(--bg-surface)] border-b border-[var(--border-hairline)]"
            >
              <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                <div className="max-w-2xl reveal">
                  <h2 className="heading-section font-bold text-[var(--text-primary)]">
                    {SITE_COPY.services.sectionTitle}
                  </h2>
                  <p className="mt-3 text-base sm:text-lg text-[var(--text-secondary)]">
                    {SITE_COPY.services.intro}
                  </p>
                </div>

                {/* 6 System Cards Opening Full Dedicated Pages */}
                <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch reveal">
                  {SERVICE_PAGES.map((service) => (
                    <article
                      key={service.slug}
                      className="group flex flex-col overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] shadow-[var(--shadow-card)] transition-shadow duration-200 hover:shadow-md"
                    >
                      <a
                        href={`/services/${service.slug}`}
                        onClick={(event) => {
                          event.preventDefault();
                          navigateToService(service.slug);
                        }}
                        aria-label={`Open ${service.title} page`}
                        className="block w-full overflow-hidden bg-[var(--bg-subtle)] text-left"
                      >
                        <VisualSlot
                          src={service.cardImage.src}
                          alt={service.cardImage.alt}
                          width={service.cardImage.width}
                          height={service.cardImage.height}
                          className={`h-52 w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] ${
                            service.cardImage.objectPosition ?? 'object-center'
                          }`}
                        />
                      </a>

                      <div className="flex flex-1 flex-col justify-between p-6">
                        <div>
                          <div className="flex items-center gap-2.5 mb-3">
                            <span className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-[var(--bg-surface)] border border-[var(--border-hairline)] shrink-0">
                              {renderServiceIcon(
                                service.icon,
                                'w-4 h-4 text-[var(--color-accent)]'
                              )}
                            </span>
                            <span className="text-xs font-medium text-[var(--text-muted)] tabular-nums">
                              {service.gallery.length} photos
                            </span>
                          </div>

                          <h3 className="heading-card font-bold text-[var(--text-primary)]">
                            <a
                              href={`/services/${service.slug}`}
                              onClick={(event) => {
                                event.preventDefault();
                                navigateToService(service.slug);
                              }}
                              className="text-left hover:text-[var(--color-accent)] transition-colors"
                            >
                              {service.title}
                            </a>
                          </h3>

                          <p className="mt-2.5 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                            {service.shortDescription}
                          </p>
                        </div>

                        <div className="mt-6 pt-4 border-t border-[var(--border-hairline)] flex items-center justify-between gap-3">
                          <a
                            href={`/services/${service.slug}`}
                            onClick={(event) => {
                              event.preventDefault();
                              navigateToService(service.slug);
                            }}
                            className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[var(--color-navy)] hover:text-[var(--color-accent)] transition-colors whitespace-nowrap"
                          >
                            <span>{SITE_COPY.services.exploreLabel}</span>
                            <ArrowRightIcon className="w-4 h-4" />
                          </a>

                          <a
                            href={buildWhatsAppUrl(
                              primaryLine.whatsappNumber,
                              service.whatsappMessage
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Ask about ${service.title} on WhatsApp`}
                            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                          >
                            <WhatsAppIcon className="w-4 h-4" />
                          </a>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            {/* ================================================================
                ABOUT SECTION
                ================================================================ */}
            <section
              id="about"
              className="py-16 sm:py-20 bg-[var(--bg-canvas)] border-b border-[var(--border-hairline)]"
            >
              <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                  <div className="lg:col-span-5 reveal">
                    <h2 className="heading-section font-bold text-[var(--text-primary)]">
                      {SITE_COPY.about.sectionTitle}
                    </h2>
                    <p className="mt-4 text-base text-[var(--text-secondary)] leading-relaxed">
                      {SITE_COPY.about.intro}
                    </p>
                  </div>

                  <div className="lg:col-span-7 reveal">
                    <figure className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-8">
                      <figcaption className="text-xs font-semibold tracking-wide uppercase text-[var(--color-accent)] mb-3">
                        {SITE_COPY.about.commitmentLabel}
                      </figcaption>
                      <blockquote className="text-lg sm:text-xl font-semibold leading-relaxed text-[var(--text-primary)]">
                        “{COMPANY_INFO.commitment}”
                      </blockquote>
                    </figure>
                  </div>
                </div>

                {/* Three Core Values */}
                <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 reveal">
                  {SITE_COPY.about.values.map((val) => (
                    <div
                      key={val.id}
                      className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6"
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-md bg-[var(--bg-canvas)] border border-[var(--border-hairline)] mb-4">
                        {renderFeatureIcon(val.icon)}
                      </div>
                      <h3 className="heading-card font-semibold text-[var(--text-primary)]">
                        {val.title}
                      </h3>
                      <p className="mt-2 text-base text-[var(--text-secondary)] leading-relaxed">
                        {val.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* ================================================================
                OUR TEAM & FIELD WORK GALLERY
                ================================================================ */}
            <section
              id="our-work"
              className="py-16 sm:py-20 bg-[var(--bg-surface)] border-b border-[var(--border-hairline)]"
            >
              <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                <div className="max-w-2xl reveal">
                  <h2 className="heading-section font-bold text-[var(--text-primary)]">
                    {SITE_COPY.fieldWork.sectionTitle}
                  </h2>
                  <p className="mt-3 text-base sm:text-lg text-[var(--text-secondary)]">
                    {SITE_COPY.fieldWork.intro}
                  </p>
                </div>

                <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 reveal">
                  {SITE_COPY.fieldWork.photos.map((photo, index) => (
                    <figure
                      key={photo.src}
                      className="flex flex-col overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)]"
                    >
                      <button
                        type="button"
                        onClick={() => setTeamLightboxIndex(index)}
                        aria-label={`View photo: ${photo.caption}`}
                        className="group block w-full overflow-hidden bg-[var(--bg-subtle)] text-left"
                      >
                        <VisualSlot
                          src={photo.src}
                          alt={photo.alt}
                          width={photo.width}
                          height={photo.height}
                          className={`h-60 w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] ${
                            photo.objectPosition ?? 'object-center'
                          }`}
                        />
                      </button>
                      <figcaption className="flex-1 border-t border-[var(--border-hairline)] px-4 py-3 text-sm font-medium text-[var(--text-secondary)]">
                        {photo.caption}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            </section>

            {/* ================================================================
                WHY CHOOSE US
                ================================================================ */}
            <section
              id="why-us"
              className="py-16 sm:py-20 bg-[var(--bg-canvas)] border-b border-[var(--border-hairline)]"
            >
              <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                <div className="max-w-2xl reveal">
                  <h2 className="heading-section font-bold text-[var(--text-primary)]">
                    {SITE_COPY.whyUs.sectionTitle}
                  </h2>
                  <p className="mt-3 text-base sm:text-lg text-[var(--text-secondary)]">
                    {SITE_COPY.whyUs.intro}
                  </p>
                </div>

                <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 reveal">
                  {SITE_COPY.whyUs.benefits.map((benefit) => (
                    <div
                      key={benefit.id}
                      className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6"
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-md bg-[var(--bg-canvas)] border border-[var(--border-hairline)] mb-4">
                        {renderFeatureIcon(benefit.icon)}
                      </div>
                      <h3 className="heading-card font-semibold text-[var(--text-primary)]">
                        {benefit.title}
                      </h3>
                      <p className="mt-2 text-base text-[var(--text-secondary)] leading-relaxed">
                        {benefit.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* ================================================================
                HOW IT WORKS (4-STEP PROCESS)
                ================================================================ */}
            <section
              id="how-it-works"
              className="py-16 sm:py-20 bg-[var(--bg-surface)] border-b border-[var(--border-hairline)]"
            >
              <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                <div className="max-w-2xl reveal">
                  <h2 className="heading-section font-bold text-[var(--text-primary)]">
                    {SITE_COPY.howItWorks.sectionTitle}
                  </h2>
                  <p className="mt-3 text-base sm:text-lg text-[var(--text-secondary)]">
                    {SITE_COPY.howItWorks.intro}
                  </p>
                </div>

                <ol className="mt-10 grid grid-cols-1 md:grid-cols-4 gap-6 reveal">
                  {SITE_COPY.howItWorks.steps.map((step) => (
                    <li
                      key={step.number}
                      className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-6 flex flex-col"
                    >
                      <span className="text-sm font-bold tabular-nums text-[var(--color-accent)] mb-3">
                        {step.number}
                      </span>
                      <h3 className="heading-card font-semibold text-[var(--text-primary)]">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-base text-[var(--text-secondary)] leading-relaxed">
                        {step.description}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
            </section>

            {/* ================================================================
                FINAL CALL-TO-ACTION / CONTACT SECTION (NO FORMS)
                ================================================================ */}
            <section id="contact" className="py-16 sm:py-20 bg-[var(--bg-canvas)]">
              <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                <div className="max-w-2xl reveal">
                  <h2 className="heading-section font-bold text-[var(--text-primary)]">
                    {SITE_COPY.contact.sectionTitle}
                  </h2>
                  <p className="mt-3 text-base sm:text-lg text-[var(--text-secondary)]">
                    {SITE_COPY.contact.intro}
                  </p>
                </div>

                {/* Direct Contact Cards: 2 Phone/WhatsApp Cards + 1 Email Card */}
                <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 reveal">
                  {COMPANY_INFO.phones.map((phone) => (
                    <div
                      key={phone.id}
                      className="flex flex-col justify-between rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6"
                    >
                      <div>
                        <p className="text-sm font-medium text-[var(--text-secondary)]">
                          {phone.label}
                        </p>
                        <p className="mt-2 text-xl font-bold tabular-nums text-[var(--text-primary)]">
                          {phone.display}
                        </p>
                        <p className="mt-1 text-sm text-[var(--text-secondary)]">
                          Available for voice calls and WhatsApp messages
                        </p>
                      </div>

                      <div className="mt-6 flex flex-col sm:flex-row gap-3">
                        <a
                          href={`tel:${phone.tel}`}
                          className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)] whitespace-nowrap transition-colors duration-150 hover:bg-[var(--bg-subtle)]"
                        >
                          <PhoneIcon className="w-4 h-4" />
                          <span>{SITE_COPY.contact.callButtonLabel}</span>
                        </a>
                        <a
                          href={buildWhatsAppUrl(phone.whatsappNumber)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-md bg-[var(--color-accent)] px-4 py-2.5 text-sm font-semibold text-[var(--color-accent-text)] whitespace-nowrap transition-colors duration-150 hover:bg-[var(--color-accent-hover)]"
                        >
                          <WhatsAppIcon className="w-4 h-4" />
                          <span>{SITE_COPY.contact.whatsappButtonLabel}</span>
                        </a>
                      </div>
                    </div>
                  ))}

                  {/* Email Card (Obfuscated in source parts, direct mailto action) */}
                  <div className="flex flex-col justify-between rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
                    <div>
                      <p className="text-sm font-medium text-[var(--text-secondary)]">
                        {SITE_COPY.contact.emailCardTitle}
                      </p>
                      <p className="mt-2 text-lg font-bold break-all text-[var(--text-primary)]">
                        <span>{COMPANY_INFO.emailUser}</span>
                        <span aria-hidden="true">&#64;</span>
                        <span>{COMPANY_INFO.emailDomain}</span>
                      </p>
                      <p className="mt-1 text-sm text-[var(--text-secondary)]">
                        {SITE_COPY.contact.emailCardSubtitle}
                      </p>
                    </div>

                    <div className="mt-6">
                      <a
                        href={`mailto:${emailAddress}`}
                        className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-[var(--color-navy)] px-4 py-2.5 text-sm font-semibold text-[var(--color-navy-text)] whitespace-nowrap transition-colors duration-150 hover:bg-[var(--color-navy-hover)]"
                      >
                        <MailIcon className="w-4 h-4" />
                        <span>{SITE_COPY.contact.emailButtonLabel}</span>
                      </a>
                    </div>
                  </div>
                </div>

                {/* Social Links */}
                <div className="mt-10 pt-8 border-t border-[var(--border-hairline)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 reveal">
                  <div>
                    <p className="text-sm font-semibold text-[var(--text-primary)]">
                      Serving clients across {COMPANY_INFO.country}
                    </p>
                    {/* TODO: Add confirmed physical street address in Rwanda and official business hours here */}
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium text-[var(--text-secondary)] mr-1">
                      {SITE_COPY.contact.socialHeading}:
                    </span>
                    {COMPANY_INFO.social.map((item) => (
                      <a
                        key={item.id}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={item.ariaLabel}
                        className="inline-flex min-w-[44px] min-h-[44px] items-center justify-center rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                      >
                        {renderSocialIcon(item.id)}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          </>
        )}
      </main>

      {/* ================================================================
          FOOTER
          ================================================================ */}
      <footer className="border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] pt-12 pb-20 sm:pb-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-[var(--border-hairline)]">
            {/* Brand Summary */}
            <div>
              <a
                href="#home"
                onClick={(event) => {
                  event.preventDefault();
                  navigateHome();
                }}
                className="inline-flex items-center gap-2.5 text-base font-bold tracking-tight text-[var(--text-primary)]"
              >
                <img
                  src={COMPANY_INFO.logoSrc}
                  alt={COMPANY_INFO.logoAlt}
                  width={320}
                  height={208}
                  loading="lazy"
                  className="h-10 w-auto object-contain shrink-0"
                />
                <span>{COMPANY_INFO.legalName}</span>
              </a>
              <p className="mt-3 text-sm text-[var(--text-secondary)] leading-relaxed">
                {COMPANY_INFO.tagline}
              </p>
            </div>

            {/* Systems Links */}
            <div>
              <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-3">
                {SITE_COPY.footer.systemsHeading}
              </h3>
              <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
                {SERVICE_PAGES.map((service) => (
                  <li key={service.slug}>
                    <a
                      href={`/services/${service.slug}`}
                      onClick={(event) => {
                        event.preventDefault();
                        navigateToService(service.slug);
                      }}
                      className="inline-block py-0.5 text-left hover:text-[var(--text-primary)] hover:underline underline-offset-4"
                    >
                      {service.navLabel}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Direct Contact */}
            <div>
              <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-3">
                {SITE_COPY.footer.contactHeading}
              </h3>
              <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
                {COMPANY_INFO.phones.map((phone) => (
                  <li key={phone.id}>
                    <a
                      href={`tel:${phone.tel}`}
                      className="tabular-nums hover:text-[var(--text-primary)] hover:underline underline-offset-4"
                    >
                      {phone.display}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href={`mailto:${emailAddress}`}
                    className="break-all hover:text-[var(--text-primary)] hover:underline underline-offset-4"
                  >
                    <span>{COMPANY_INFO.emailUser}</span>
                    <span aria-hidden="true">&#64;</span>
                    <span>{COMPANY_INFO.emailDomain}</span>
                  </a>
                </li>
              </ul>
            </div>

            {/* Social Links */}
            <div>
              <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-3">
                {SITE_COPY.footer.socialHeading}
              </h3>
              <div className="flex items-center gap-2.5">
                {COMPANY_INFO.social.map((item) => (
                  <a
                    key={item.id}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.ariaLabel}
                    className="inline-flex min-w-[44px] min-h-[44px] items-center justify-center rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                  >
                    {renderSocialIcon(item.id)}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-6 pr-16 sm:pr-0 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-sm text-[var(--text-secondary)]">
            <p>
              &copy; {currentYear} {COMPANY_INFO.legalName}. All rights reserved.
            </p>
            <p>{COMPANY_INFO.country}</p>
          </div>
        </div>
      </footer>

      {/* Homepage Team Gallery Lightbox */}
      <Lightbox
        images={SITE_COPY.fieldWork.photos}
        activeIndex={teamLightboxIndex}
        onClose={() => setTeamLightboxIndex(null)}
        onSelectIndex={setTeamLightboxIndex}
      />

      {/* Persistent Floating WhatsApp Action Button */}
      <a
        href={buildWhatsAppUrl(primaryLine.whatsappNumber, floatingWhatsAppMessage)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with BILTECH SECURITY LTD on WhatsApp (opens in a new tab)"
        className="fixed bottom-5 right-5 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-accent)] text-[var(--color-accent-text)] shadow-[var(--shadow-float)] transition-transform duration-150 hover:scale-105 hover:bg-[var(--color-accent-hover)]"
      >
        <WhatsAppIcon className="w-6 h-6" />
      </a>
    </div>
  );
}
