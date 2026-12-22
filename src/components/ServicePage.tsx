import React, { useState } from 'react';
import {
  SERVICE_PAGES,
  type ServiceIconKey,
  type ServicePageData,
  type ServiceSlug,
} from '../content/servicePages';
import { COMPANY_INFO, buildWhatsAppUrl } from '../content/siteContent';
import {
  ArrowRightIcon,
  BellIcon,
  CameraIcon,
  CheckmarkIcon,
  FireExtinguisherIcon,
  FlameIcon,
  KeyLockIcon,
  MailIcon,
  PhoneIcon,
  ShieldIcon,
  WhatsAppIcon,
} from './Icons';
import { Lightbox } from './Lightbox';
import { VisualSlot } from './VisualSlot';

interface ServicePageProps {
  service: ServicePageData;
  onNavigateHome: (sectionId?: string) => void;
  onNavigateService: (slug: ServiceSlug) => void;
}

export function renderServiceIcon(icon: ServiceIconKey, className = 'w-5 h-5 text-[var(--color-accent)]') {
  switch (icon) {
    case 'flame':
      return <FlameIcon className={className} />;
    case 'camera':
      return <CameraIcon className={className} />;
    case 'bell':
      return <BellIcon className={className} />;
    case 'extinguisher':
      return <FireExtinguisherIcon className={className} />;
    case 'lock':
      return <KeyLockIcon className={className} />;
    case 'shield':
      return <ShieldIcon className={className} />;
  }
}

export const ServicePage: React.FC<ServicePageProps> = ({
  service,
  onNavigateHome,
  onNavigateService,
}) => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const primaryLine = COMPANY_INFO.phones[0];
  const emailAddress = `${COMPANY_INFO.emailUser}@${COMPANY_INFO.emailDomain}`;
  const otherServices = SERVICE_PAGES.filter((item) => item.slug !== service.slug);

  return (
    <div className="bg-[var(--bg-canvas)]">
      {/* ================================================================
          SYSTEM HERO & BREADCRUMB
          ================================================================ */}
      <section className="hero-backdrop border-b border-[var(--border-hairline)] py-10 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb navigation */}
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex flex-wrap items-center gap-2 text-sm text-[var(--text-secondary)]"
          >
            <button
              type="button"
              onClick={() => onNavigateHome()}
              className="font-medium hover:text-[var(--color-accent)] hover:underline underline-offset-4"
            >
              Home
            </button>
            <span aria-hidden="true" className="text-[var(--text-muted)]">
              /
            </span>
            <button
              type="button"
              onClick={() => onNavigateHome('services')}
              className="font-medium hover:text-[var(--color-accent)] hover:underline underline-offset-4"
            >
              Systems
            </button>
            <span aria-hidden="true" className="text-[var(--text-muted)]">
              /
            </span>
            <span className="font-semibold text-[var(--text-primary)]">{service.navLabel}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-4">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-[var(--color-accent-tint)] border border-[var(--border-hairline)]">
                  {renderServiceIcon(service.icon, 'w-5 h-5 text-[var(--color-accent)]')}
                </span>
                <p className="text-sm font-semibold text-[var(--color-accent)]">
                  {service.tagline}
                </p>
              </div>

              <h1 className="heading-hero font-bold text-[var(--text-primary)] max-w-2xl">
                {service.title}
              </h1>

              <div className="mt-5 space-y-4 text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed max-w-2xl">
                {service.introParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href={buildWhatsAppUrl(primaryLine.whatsappNumber, service.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[var(--color-accent)] px-6 py-3 text-base font-semibold text-[var(--color-accent-text)] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[var(--color-accent-hover)]"
                >
                  <WhatsAppIcon className="w-5 h-5" />
                  <span>Request via WhatsApp</span>
                </a>
                <a
                  href={`tel:${primaryLine.tel}`}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-6 py-3 text-base font-semibold text-[var(--text-primary)] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[var(--bg-subtle)]"
                >
                  <PhoneIcon className="w-4 h-4" />
                  <span>Call {primaryLine.display}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 flex">
              <button
                type="button"
                onClick={() => setLightboxIndex(0)}
                aria-label={`Enlarge photo: ${service.cardImage.caption}`}
                className="group relative w-full overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-[var(--shadow-card)] text-left"
              >
                <VisualSlot
                  src={service.cardImage.src}
                  alt={service.cardImage.alt}
                  width={service.cardImage.width}
                  height={service.cardImage.height}
                  priority
                  className={`h-64 sm:h-80 lg:h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02] ${
                    service.cardImage.objectPosition ?? 'object-center'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          INSTALLATION & EQUIPMENT PHOTO GALLERY
          ================================================================ */}
      <section className="py-14 sm:py-16 bg-[var(--bg-surface)] border-b border-[var(--border-hairline)]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
            <div>
              <h2 className="heading-section font-bold text-[var(--text-primary)]">
                Photos &amp; Field Installations
              </h2>
              <p className="mt-2 text-base text-[var(--text-secondary)]">
                Real equipment and installation work by {COMPANY_INFO.legalName}. Select any photo to enlarge.
              </p>
            </div>
          </div>

          <div
            className={`mt-8 grid grid-cols-1 sm:grid-cols-2 ${
              service.gallery.length >= 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-2'
            } gap-6`}
          >
            {service.gallery.map((photo, index) => (
              <figure
                key={photo.src}
                className="flex flex-col overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)]"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  aria-label={`View larger image: ${photo.caption}`}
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
          STANDARD SOLUTIONS & SERVICES LAYOUT
          ================================================================ */}
      {service.solutions && service.solutions.length > 0 && (
        <section className="py-14 sm:py-16 bg-[var(--bg-canvas)] border-b border-[var(--border-hairline)]">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h2 className="heading-section font-bold text-[var(--text-primary)]">
              {service.solutionsHeading}
            </h2>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {service.solutions.map((item) => (
                <article
                  key={item.title}
                  className="flex flex-col rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6"
                >
                  {item.number && (
                    <span className="text-sm font-bold tabular-nums text-[var(--color-accent)] mb-2">
                      {item.number}
                    </span>
                  )}
                  <h3 className="heading-card font-semibold text-[var(--text-primary)]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-base text-[var(--text-secondary)] leading-relaxed">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Checklist Services (Fire Suppression, CCTV, Fire Alarm, Intruder Alarm) */}
      {service.services && service.services.length > 0 && (
        <section className="py-14 sm:py-16 bg-[var(--bg-surface)] border-b border-[var(--border-hairline)]">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-4">
                <h2 className="heading-section font-bold text-[var(--text-primary)]">
                  {service.servicesHeading}
                </h2>
                <p className="mt-3 text-base text-[var(--text-secondary)] leading-relaxed">
                  Supplied, installed, tested, and maintained by our team across Rwanda.
                </p>
              </div>
              <div className="lg:col-span-8">
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {service.services.map((line) => (
                    <li
                      key={line}
                      className="flex items-start gap-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 text-base text-[var(--text-primary)]"
                    >
                      <span className="mt-1 shrink-0 text-[var(--color-accent)]">
                        <CheckmarkIcon className="w-4 h-4" />
                      </span>
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Detailed Services Grid (Fire Extinguishers) */}
      {service.detailedServices && service.detailedServices.length > 0 && (
        <section className="py-14 sm:py-16 bg-[var(--bg-surface)] border-b border-[var(--border-hairline)]">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h2 className="heading-section font-bold text-[var(--text-primary)]">
              {service.servicesHeading}
            </h2>
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {service.detailedServices.map((detail) => (
                <article
                  key={detail.title}
                  className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-6"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-md bg-[var(--color-accent-tint)] border border-[var(--border-hairline)] mb-4">
                    <CheckmarkIcon className="w-4 h-4 text-[var(--color-accent)]" />
                  </div>
                  <h3 className="heading-card font-semibold text-[var(--text-primary)]">
                    {detail.title}
                  </h3>
                  <p className="mt-2 text-base text-[var(--text-secondary)] leading-relaxed">
                    {detail.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ================================================================
          SUBSECTIONS LAYOUT (Access Control + Time & Attendance)
          ================================================================ */}
      {service.subsections &&
        service.subsections.map((section, idx) => (
          <section
            key={section.heading}
            className={`py-14 sm:py-16 border-b border-[var(--border-hairline)] ${
              idx % 2 === 0 ? 'bg-[var(--bg-canvas)]' : 'bg-[var(--bg-surface)]'
            }`}
          >
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl">
                {section.subtitle && (
                  <p className="text-sm font-semibold text-[var(--color-accent)] mb-2">
                    {section.subtitle}
                  </p>
                )}
                <h2 className="heading-section font-bold text-[var(--text-primary)]">
                  {section.heading}
                </h2>
                {section.introParagraphs && (
                  <div className="mt-4 space-y-3 text-base text-[var(--text-secondary)] leading-relaxed">
                    {section.introParagraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                )}
              </div>

              {section.solutionsHeading && (
                <h3 className="mt-10 text-xl font-bold text-[var(--text-primary)]">
                  {section.solutionsHeading}
                </h3>
              )}
              <div className="mt-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                {section.solutions.map((item) => (
                  <article
                    key={item.title}
                    className={`rounded-lg border border-[var(--border-hairline)] p-5 ${
                      idx % 2 === 0 ? 'bg-[var(--bg-surface)]' : 'bg-[var(--bg-canvas)]'
                    }`}
                  >
                    {item.number && (
                      <span className="text-sm font-bold tabular-nums text-[var(--color-accent)] block mb-1.5">
                        {item.number}
                      </span>
                    )}
                    <h4 className="text-base font-semibold text-[var(--text-primary)] leading-snug">
                      {item.title}
                    </h4>
                    <p className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed">
                      {item.description}
                    </p>
                  </article>
                ))}
              </div>

              <h3 className="mt-10 text-xl font-bold text-[var(--text-primary)]">
                {section.servicesHeading}
              </h3>
              <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {section.services.map((line) => (
                  <li
                    key={line}
                    className={`flex items-start gap-2.5 rounded-lg border border-[var(--border-hairline)] p-4 text-sm sm:text-base text-[var(--text-primary)] ${
                      idx % 2 === 0 ? 'bg-[var(--bg-surface)]' : 'bg-[var(--bg-canvas)]'
                    }`}
                  >
                    <span className="mt-1 shrink-0 text-[var(--color-accent)]">
                      <CheckmarkIcon className="w-4 h-4" />
                    </span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}

      {/* ================================================================
          WHY CHOOSE US & TARGET CLIENTS
          ================================================================ */}
      <section className="py-14 sm:py-16 bg-[var(--bg-canvas)] border-b border-[var(--border-hairline)]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div
            className={`grid grid-cols-1 gap-10 ${
              service.targetClients ? 'lg:grid-cols-12' : ''
            }`}
          >
            <div className={service.targetClients ? 'lg:col-span-7' : ''}>
              <h2 className="heading-section font-bold text-[var(--text-primary)]">
                {service.whyChooseHeading}
              </h2>
              <ul
                className={`mt-6 grid grid-cols-1 gap-3.5 ${
                  service.targetClients ? 'sm:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-3'
                }`}
              >
                {service.whyChoose.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 text-base text-[var(--text-primary)]"
                  >
                    <span className="mt-1 shrink-0 text-[var(--color-accent)]">
                      <CheckmarkIcon className="w-4 h-4" />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {service.targetClients && (
              <div className="lg:col-span-5">
                <h2 className="heading-section font-bold text-[var(--text-primary)]">
                  Our Target Clients
                </h2>
                <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                  {service.targetClients.map((client) => (
                    <li
                      key={client}
                      className="flex items-center gap-2.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3 text-base text-[var(--text-primary)]"
                    >
                      <span className="shrink-0 text-[var(--color-navy)]">
                        <ShieldIcon className="w-4 h-4" />
                      </span>
                      <span>{client}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ================================================================
          SYSTEM CALL TO ACTION
          ================================================================ */}
      <section className="py-14 sm:py-16 bg-[var(--bg-surface)] border-b border-[var(--border-hairline)]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-7 sm:p-10">
            <div className="max-w-3xl">
              <h2 className="heading-section font-bold text-[var(--text-primary)]">
                {service.ctaHeading}
              </h2>
              <div className="mt-3 space-y-2.5 text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
                {service.ctaParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <p className="mt-4 text-sm font-semibold text-[var(--color-navy)]">
                {service.closingMotto}
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
              {COMPANY_INFO.phones.map((phone) => (
                <div
                  key={phone.id}
                  className="flex flex-col justify-between rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5"
                >
                  <div>
                    <p className="text-sm font-medium text-[var(--text-secondary)]">
                      {phone.label}
                    </p>
                    <p className="mt-1.5 text-lg font-bold tabular-nums text-[var(--text-primary)]">
                      {phone.display}
                    </p>
                  </div>
                  <div className="mt-4 flex flex-col sm:flex-row gap-2.5">
                    <a
                      href={`tel:${phone.tel}`}
                      className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2 text-sm font-semibold text-[var(--text-primary)] whitespace-nowrap transition-colors hover:bg-[var(--bg-subtle)]"
                    >
                      <PhoneIcon className="w-4 h-4" />
                      <span>Call</span>
                    </a>
                    <a
                      href={buildWhatsAppUrl(phone.whatsappNumber, service.whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-md bg-[var(--color-accent)] px-3.5 py-2 text-sm font-semibold text-[var(--color-accent-text)] whitespace-nowrap transition-colors hover:bg-[var(--color-accent-hover)]"
                    >
                      <WhatsAppIcon className="w-4 h-4" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              ))}

              <div className="flex flex-col justify-between rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5">
                <div>
                  <p className="text-sm font-medium text-[var(--text-secondary)]">Email Us</p>
                  <p className="mt-1.5 text-base font-bold break-all text-[var(--text-primary)]">
                    <span>{COMPANY_INFO.emailUser}</span>
                    <span aria-hidden="true">&#64;</span>
                    <span>{COMPANY_INFO.emailDomain}</span>
                  </p>
                </div>
                <div className="mt-4">
                  <a
                    href={`mailto:${emailAddress}`}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-[var(--color-navy)] px-4 py-2 text-sm font-semibold text-[var(--color-navy-text)] whitespace-nowrap transition-colors hover:bg-[var(--color-navy-hover)]"
                  >
                    <MailIcon className="w-4 h-4" />
                    <span>Send Email</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          EXPLORE OTHER SYSTEMS
          ================================================================ */}
      <section className="py-14 sm:py-16 bg-[var(--bg-canvas)]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <h2 className="heading-section font-bold text-[var(--text-primary)]">
                Explore Other Systems
              </h2>
              <p className="mt-2 text-base text-[var(--text-secondary)]">
                Discover the rest of our fire safety and security solutions.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigateHome()}
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[var(--color-navy)] hover:text-[var(--color-accent)] whitespace-nowrap shrink-0"
            >
              <span>Back to Homepage</span>
              <ArrowRightIcon className="w-4 h-4" />
            </button>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {otherServices.map((item) => (
              <a
                key={item.slug}
                href={`/services/${item.slug}`}
                onClick={(event) => {
                  event.preventDefault();
                  onNavigateService(item.slug);
                }}
                className="group flex flex-col overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-left transition-shadow hover:shadow-[var(--shadow-card)]"
              >
                <div className="overflow-hidden bg-[var(--bg-subtle)]">
                  <VisualSlot
                    src={item.cardImage.src}
                    alt={item.cardImage.alt}
                    width={item.cardImage.width}
                    height={item.cardImage.height}
                    className={`h-32 w-full object-cover transition-transform duration-300 group-hover:scale-[1.04] ${
                      item.cardImage.objectPosition ?? 'object-center'
                    }`}
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-4">
                  <h3 className="text-sm font-bold text-[var(--text-primary)] group-hover:text-[var(--color-accent)]">
                    {item.navLabel}
                  </h3>
                  <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[var(--text-secondary)] group-hover:text-[var(--color-accent)]">
                    <span>Open page</span>
                    <ArrowRightIcon className="w-3.5 h-3.5" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <Lightbox
        images={service.gallery}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={setLightboxIndex}
      />
    </div>
  );
};
