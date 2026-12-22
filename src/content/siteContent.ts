/**
 * Centralized copy & configuration for BILTECH SECURITY LTD.
 * Structured in one place so an English / Kinyarwanda translation object
 * can be added cleanly in the future without touching layout components.
 */

export interface PhoneLine {
  id: string;
  label: string;
  display: string;
  tel: string;
  whatsappNumber: string;
}

export interface TeamPhoto {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  objectPosition?: string;
}

export const WHATSAPP_DEFAULT_MESSAGE =
  'Hello BILTECH SECURITY, I would like to ask about your services.';

export function buildWhatsAppUrl(phoneDigits: string, message = WHATSAPP_DEFAULT_MESSAGE): string {
  return `https://wa.me/${phoneDigits}?text=${encodeURIComponent(message)}`;
}

export const COMPANY_INFO = {
  brandShort: 'BILTECH SECURITY',
  legalName: 'BILTECH SECURITY LTD',
  logoSrc: '/assets/optimized/logo.webp',
  logoAlt: 'BILTECH SECURITY LTD official logo',
  country: 'Rwanda',
  tagline: 'Fire Safety & Security Systems in Rwanda',
  commitment:
    'We are committed to providing reliable, professional and quality fire safety and security system solutions to protect people, property and businesses.',
  // Split email parts so raw address is not trivially scraped from static markup
  emailUser: 'biltechsecurity',
  emailDomain: 'gmail.com',
  phones: [
    {
      id: 'line-1',
      label: 'Primary Line',
      display: '+250 783 325 469',
      tel: '+250783325469',
      whatsappNumber: '250783325469',
    },
    {
      id: 'line-2',
      label: 'Secondary Line',
      display: '+250 737 734 469',
      tel: '+250737734469',
      whatsappNumber: '250737734469',
    },
  ] satisfies PhoneLine[],
  social: [
    {
      id: 'x',
      name: 'X (Twitter)',
      href: 'https://x.com/BILTECHSECURITY',
      ariaLabel: 'Follow BILTECH SECURITY LTD on X (opens in a new tab)',
    },
    {
      id: 'instagram',
      name: 'Instagram',
      href: 'https://www.instagram.com/biltechsecurity?avpt=Yzd6eDc2aWxzbHc1',
      ariaLabel: 'Follow BILTECH SECURITY LTD on Instagram (opens in a new tab)',
    },
    {
      id: 'tiktok',
      name: 'TikTok',
      href: 'https://www.tiktok.com/@bil_tech?_r=1&_t=ZS-9BitzsQjBJM',
      ariaLabel: 'Follow BILTECH SECURITY LTD on TikTok (opens in a new tab)',
    },
  ],
};

export const SITE_COPY = {
  nav: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Systems', href: '#services' },
    { label: 'Our Work', href: '#our-work' },
    { label: 'Contact', href: '#contact' },
  ],
  headerCta: 'Call Now',
  hero: {
    headline: 'Protecting People, Property and Businesses.',
    subheadline:
      'Complete fire suppression, fire alarms, fire extinguishers, CCTV surveillance, access control and intruder alarm systems across Rwanda — supplied, installed, maintained and tested.',
    primaryWhatsAppLabel: 'WhatsApp Us',
    primaryCallLabel: 'Call Now',
    secondaryLinkLabel: 'Explore Our Systems',
    trustPoints: [
      'Fire Suppression & Alarms',
      'Fire Extinguishers',
      'CCTV & Access Control',
      'Installation & Maintenance',
    ],
    imageSrc:
      '/assets/optimized/engineer_at_work_with_company_name_on_back_best_quality_picture_4436e279.webp',
    imageAlt:
      'BILTECH SECURITY LTD technician wearing branded vest and hard hat installing fire suppression hardware',
  },
  about: {
    sectionTitle: 'About BILTECH SECURITY LTD',
    intro:
      'BILTECH SECURITY LTD delivers practical fire safety and electronic security system solutions for homes, offices, schools, commercial buildings, and industrial facilities across Rwanda.',
    commitmentLabel: 'Our Commitment',
    values: [
      {
        id: 'reliable',
        icon: 'shield' as const,
        title: 'Reliable',
        description:
          'Dependable systems and responsive support so your safety equipment is ready when it matters.',
      },
      {
        id: 'professional',
        icon: 'wrench' as const,
        title: 'Professional',
        description:
          'Careful installation, clear communication, and thorough inspection and testing on every site.',
      },
      {
        id: 'quality',
        icon: 'checkmark' as const,
        title: 'Quality',
        description:
          'Durable fire safety equipment and security hardware selected for consistent long-term performance.',
      },
    ],
  },
  services: {
    sectionTitle: 'Our Fire Safety & Security Systems',
    intro:
      'Select any system below to open its full page with solutions, services, and real installation photos.',
    exploreLabel: 'View system details',
  },
  fieldWork: {
    sectionTitle: 'Our Team & Field Work',
    intro:
      'Real installations, equipment servicing, and on-site engineering carried out by BILTECH SECURITY LTD across Rwanda.',
    photos: [
      {
        src: '/assets/optimized/founder_at_work_6c0d3720.webp',
        alt: 'BILTECH SECURITY LTD engineer beside a live multi-channel CCTV monitor and rack',
        caption: 'Live CCTV system commissioning and monitoring verification',
        width: 1040,
        height: 780,
        objectPosition: 'object-top',
      },
      {
        src: '/assets/optimized/team_at_work_afab440e.webp',
        alt: 'BILTECH SECURITY LTD field team on assignment at Groupe Scolaire Marie Merci Kibeho',
        caption: 'Field engineering team on site at Groupe Scolaire Marie Merci Kibeho',
        width: 1080,
        height: 1080,
        objectPosition: 'object-top',
      },
      {
        src: '/assets/optimized/team_3bfd48f4.webp',
        alt: 'BILTECH SECURITY LTD technicians wearing high-visibility vests on site',
        caption: 'Technicians preparing for outdoor inspection and installation work',
        width: 780,
        height: 1040,
        objectPosition: 'object-top',
      },
      {
        src: '/assets/optimized/team_selfie_71a0d498.webp',
        alt: 'BILTECH SECURITY LTD installation crew traveling between client sites in Rwanda',
        caption: 'Installation and servicing crew supporting clients across Rwanda',
        width: 1080,
        height: 1080,
        objectPosition: 'object-top',
      },
    ] satisfies TeamPhoto[],
  },
  whyUs: {
    sectionTitle: 'Why Choose Us',
    intro:
      'Work with a single dedicated team for both fire safety and security systems.',
    benefits: [
      {
        id: 'one-roof',
        icon: 'shield' as const,
        title: 'Complete Fire & Security Under One Roof',
        description:
          'Coordinate fire suppression, fire alarms, extinguishers, CCTV, access control and intruder alarms through one dependable partner.',
      },
      {
        id: 'lifecycle',
        icon: 'wrench' as const,
        title: 'Installation, Maintenance & Inspection Support',
        description:
          'We handle initial supply and setup as well as scheduled servicing, testing and troubleshooting.',
      },
      {
        id: 'reliable-service',
        icon: 'clock' as const,
        title: 'Professional & Reliable Service',
        description:
          'Clear recommendations, tidy workmanship and practical support focused on protecting people and property.',
      },
      {
        id: 'quality-work',
        icon: 'checkmark' as const,
        title: 'Quality Equipment & Workmanship',
        description:
          'We supply dependable fire safety equipment and security hardware built for everyday commercial and residential use.',
      },
      {
        id: 'direct-contact',
        icon: 'bell' as const,
        title: 'Direct Contact via Call & WhatsApp',
        description:
          'Speak directly with our team by phone, WhatsApp or email without long forms or delays.',
      },
    ],
  },
  howItWorks: {
    sectionTitle: 'How It Works',
    intro: 'A straightforward process from first conversation to ongoing system care.',
    steps: [
      {
        number: '01',
        title: 'Contact Us',
        description:
          'Reach out by phone, WhatsApp or email to tell us what your home, office or facility needs.',
      },
      {
        number: '02',
        title: 'We Assess Your Needs',
        description:
          'We review your site requirements and recommend suitable fire safety or security system options.',
      },
      {
        number: '03',
        title: 'Installation or Service',
        description:
          'Our team carries out installation, extinguisher refilling, servicing or equipment supply.',
      },
      {
        number: '04',
        title: 'Ongoing Maintenance & Support',
        description:
          'We remain available for routine inspections, testing, maintenance and troubleshooting.',
      },
    ],
  },
  contact: {
    sectionTitle: 'Need fire safety or security solutions? Talk to us today.',
    intro:
      'Choose a phone line, open a WhatsApp chat, or send us an email. No forms required.',
    callButtonLabel: 'Call',
    whatsappButtonLabel: 'WhatsApp',
    emailCardTitle: 'Email Us',
    emailCardSubtitle: 'Send project details or service requests directly to our inbox.',
    emailButtonLabel: 'Send Email',
    socialHeading: 'Connect With Us',
  },
  footer: {
    systemsHeading: 'Systems',
    quickLinksHeading: 'Quick Links',
    contactHeading: 'Direct Contact',
    socialHeading: 'Follow Us',
  },
};
