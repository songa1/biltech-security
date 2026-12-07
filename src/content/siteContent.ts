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

export interface ServiceCategory {
  id: string;
  icon: 'extinguisher' | 'flame' | 'camera';
  title: string;
  description: string;
  items: string[];
  whatsappMessage: string;
}

export const WHATSAPP_DEFAULT_MESSAGE =
  'Hello BILTECH SECURITY, I would like to ask about your services.';

export function buildWhatsAppUrl(phoneDigits: string, message = WHATSAPP_DEFAULT_MESSAGE): string {
  return `https://wa.me/${phoneDigits}?text=${encodeURIComponent(message)}`;
}

export const COMPANY_INFO = {
  brandShort: 'BILTECH SECURITY',
  legalName: 'BILTECH SECURITY LTD',
  logoSrc: '/assets/aistudio/logo_transparent.png',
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
    { label: 'Services', href: '#services' },
    { label: 'Why Us', href: '#why-us' },
    { label: 'Contact', href: '#contact' },
  ],
  headerCta: 'Call Now',
  hero: {
    headline: 'Protecting People, Property and Businesses.',
    subheadline:
      'Fire safety equipment and professional security systems across Rwanda — supplied, installed, maintained and tested with care.',
    primaryWhatsAppLabel: 'WhatsApp Us',
    primaryCallLabel: 'Call Now',
    secondaryLinkLabel: 'View Our Services',
    trustPoints: [
      'Fire Safety',
      'CCTV & Access Control',
      'Installation & Maintenance',
      'Inspection & Testing',
    ],
    imageSrc:
      '/assets/aistudio/engineer_at_work_with_company_name_on_back_best_quality_picture_4436e279.jpeg',
    imageAlt:
      'BILTECH SECURITY LTD technician wearing branded vest and hard hat installing ceiling equipment',
  },
  about: {
    sectionTitle: 'About BILTECH SECURITY LTD',
    intro:
      'BILTECH SECURITY LTD delivers practical fire safety and electronic security system solutions for homes, offices, commercial buildings, and industrial facilities across Rwanda.',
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
    sectionTitle: 'Our Services',
    intro:
      'Complete fire protection and electronic security solutions tailored to your building or business.',
    requestButtonLabel: 'Request this service',
    visualCards: [
      {
        imageSrc: '/assets/aistudio/fire_extinguishers_best_quality_picture_199a215d.jpeg',
        imageAlt:
          'Range of CO2, dry powder, foam and water fire extinguishers supplied and serviced by BILTECH SECURITY LTD',
        width: 1280,
        height: 960,
        caption: 'Fire extinguisher supply, refilling, inspection and servicing (CO2, Powder, Foam & Water)',
      },
      {
        imageSrc: '/assets/aistudio/cctv_4_8e6cca73.jpeg',
        imageAlt:
          'Live multi-camera CCTV surveillance monitor displaying indoor and outdoor security views',
        width: 1080,
        height: 1080,
        caption: 'CCTV camera installation, multi-screen monitoring and maintenance',
      },
      {
        imageSrc: '/assets/aistudio/acces_control_door_lock_a28bd02c.jpeg',
        imageAlt:
          'Biometric fingerprint and keypad access control and time attendance terminal mounted beside a door',
        width: 1080,
        height: 1080,
        caption: 'Access control and time and attendance systems installation and maintenance',
      },
    ],
    categories: [
      {
        id: 'fire-extinguisher-services',
        icon: 'extinguisher',
        title: 'Fire Extinguisher Services',
        description:
          'Complete supply, refilling, inspection and ongoing care to keep your portable extinguishers ready for use.',
        items: [
          'Fire Extinguisher Refilling',
          'Fire Extinguisher Inspection',
          'Fire Extinguisher Servicing',
          'Fire Extinguisher Maintenance',
          'Supply of Fire Extinguishers and Fire Safety Equipment',
        ],
        whatsappMessage:
          'Hello BILTECH SECURITY, I would like to ask about your Fire Extinguisher Services.',
      },
      {
        id: 'fire-fighting-systems',
        icon: 'flame',
        title: 'Fire Fighting Systems',
        description:
          'Dedicated fire suppression systems designed to help protect high-risk rooms, equipment and facilities.',
        items: ['Fire Suppression Systems'],
        whatsappMessage:
          'Hello BILTECH SECURITY, I would like to ask about your Fire Fighting Systems (Fire Suppression Systems).',
      },
      {
        id: 'security-systems-services',
        icon: 'camera',
        title: 'Security Systems Services',
        description:
          'End-to-end installation, maintenance, testing and troubleshooting for modern premises security.',
        items: [
          'CCTV Cameras Installation and Maintenance',
          'Access Control Systems Installation and Maintenance',
          'Time and Attendance Systems Installation and Maintenance',
          'Fire Alarm Systems Installation and Maintenance',
          'Intruder Alarm Systems Installation and Maintenance',
          'Security Systems Inspection, Testing and Troubleshooting',
        ],
        whatsappMessage:
          'Hello BILTECH SECURITY, I would like to ask about your Security Systems Services.',
      },
    ] satisfies ServiceCategory[],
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
          'Coordinate fire extinguishers, suppression, alarms, CCTV and access control through one dependable partner.',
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
    quickLinksHeading: 'Quick Links',
    contactHeading: 'Direct Contact',
    socialHeading: 'Follow Us',
  },
};
