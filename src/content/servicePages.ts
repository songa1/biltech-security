/**
 * Dedicated page content for every BILTECH SECURITY LTD system.
 * Copy closely matches the owner-provided specifications and pairs
 * each system with authentic project and equipment photography.
 */

export type ServiceSlug =
  | 'fire-suppression'
  | 'cctv-systems'
  | 'fire-alarm'
  | 'fire-extinguishers'
  | 'access-control'
  | 'intruder-alarm';

export type ServiceIconKey =
  | 'flame'
  | 'camera'
  | 'bell'
  | 'extinguisher'
  | 'lock'
  | 'shield';

export interface ServicePhoto {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  objectPosition?: string;
}

export interface SolutionItem {
  number?: string;
  title: string;
  description: string;
}

export interface ServiceSectionBlock {
  heading: string;
  subtitle?: string;
  introParagraphs?: string[];
  solutionsHeading?: string;
  solutions: SolutionItem[];
  servicesHeading: string;
  services: string[];
}

export interface ServicePageData {
  slug: ServiceSlug;
  navLabel: string;
  title: string;
  tagline: string;
  shortDescription: string;
  icon: ServiceIconKey;
  cardImage: ServicePhoto;
  introParagraphs: string[];
  solutionsHeading?: string;
  solutions?: SolutionItem[];
  servicesHeading?: string;
  services?: string[];
  detailedServices?: { title: string; description: string }[];
  subsections?: ServiceSectionBlock[];
  whyChooseHeading: string;
  whyChoose: string[];
  targetClients?: string[];
  ctaHeading: string;
  ctaParagraphs: string[];
  closingMotto: string;
  whatsappMessage: string;
  gallery: ServicePhoto[];
}

export const SERVICE_PAGES: ServicePageData[] = [
  {
    slug: 'fire-suppression',
    navLabel: 'Fire Suppression',
    title: 'Fire Suppression Systems',
    tagline: 'Advanced Protection Against Fire Hazards',
    shortDescription:
      'Automatic clean-agent FM-200 systems, suppression cylinders, releasing control panels, pipework and alarm integration.',
    icon: 'flame',
    cardImage: {
      src: '/assets/optimized/engineer_at_work_with_company_name_on_back_best_quality_picture_4436e279.webp',
      alt: 'BILTECH SECURITY LTD engineer installing red ceiling-mounted fire suppression hardware',
      caption: 'Overhead suppression pipework and nozzle bracket installation by BILTECH SECURITY LTD',
      width: 1280,
      height: 960,
      objectPosition: 'object-top',
    },
    introParagraphs: [
      'BILTECH SECURITY LTD provides professional Fire Suppression System solutions designed to protect people, buildings, valuable assets, and critical equipment against fire hazards.',
      'Our fire suppression systems are designed to detect fire conditions and automatically release the appropriate extinguishing agent to control or suppress fires quickly, helping to minimize damage and improve safety.',
    ],
    solutionsHeading: 'Our Fire Suppression Solutions',
    solutions: [
      {
        number: '01',
        title: 'FM-200 Fire Suppression Systems',
        description:
          'FM-200 is a clean-agent fire suppression system designed to protect sensitive environments such as server rooms, data centers, control rooms, and electrical equipment rooms. It suppresses fire without leaving water or powder residue.',
      },
      {
        number: '02',
        title: 'Fire Suppression Cylinders',
        description:
          'We supply and install fire suppression cylinders equipped with the necessary valves, pressure gauges, discharge hoses, and other accessories required for reliable system operation.',
      },
      {
        number: '03',
        title: 'Releasing Control Panels',
        description:
          'The releasing control panel monitors the fire detection system and manages the automatic suppression release sequence according to the approved system configuration.',
      },
      {
        number: '04',
        title: 'Discharge Nozzles and Pipework',
        description:
          'Specially designed pipes and discharge nozzles distribute the extinguishing agent throughout the protected area to achieve effective fire suppression.',
      },
      {
        number: '05',
        title: 'Detection and Alarm Integration',
        description:
          'Fire detectors, sounders, manual release stations, and abort switches can be integrated into the suppression system to provide early warning and controlled system operation.',
      },
    ],
    servicesHeading: 'Our Services',
    services: [
      'Fire Suppression System Design and Installation.',
      'FM-200 System Installation.',
      'Fire Detection and Releasing Panel Configuration.',
      'Testing and Commissioning.',
      'Preventive Maintenance and Inspection.',
      'Troubleshooting and Repairs.',
      'System Upgrades and Technical Support.',
    ],
    whyChooseHeading: 'Why Choose BILTECH SECURITY LTD?',
    whyChoose: [
      'Professional installation and technical support.',
      'Reliable fire protection solutions.',
      'Quality equipment and accessories.',
      'Preventive maintenance services.',
      'Commitment to safety and customer satisfaction.',
    ],
    ctaHeading: 'Protect What Matters Most',
    ctaParagraphs: [
      'Your safety is our priority. Contact BILTECH SECURITY LTD today for professional Fire Suppression System installation, inspection, maintenance, and technical support.',
    ],
    closingMotto: 'BILTECH SECURITY LTD – Protecting Lives, Property and Businesses.',
    whatsappMessage:
      'Hello BILTECH SECURITY, I would like to ask about your Fire Suppression Systems (including FM-200 installation and maintenance).',
    gallery: [
      {
        src: '/assets/optimized/engineer_at_work_with_company_name_on_back_best_quality_picture_4436e279.webp',
        alt: 'Technician wearing BILTECH SECURITY LTD safety vest and hard hat installing ceiling suppression bracket',
        caption: 'Installing red overhead fire suppression mounting hardware beside a ceiling detector',
        width: 1280,
        height: 960,
        objectPosition: 'object-top',
      },
      {
        src: '/assets/optimized/fire_extinguishers_best_quality_picture_199a215d.webp',
        alt: 'Pressurized fire protection cylinders including CO2 cylinder and wheeled units',
        caption: 'High-pressure CO₂ and firefighting cylinders inspected and prepared for deployment',
        width: 1280,
        height: 960,
      },
      {
        src: '/assets/optimized/engineer_at_work_best_quality_caf9e9c2.webp',
        alt: 'Engineer testing fire alarm releasing and control panel with sounder and break glass unit',
        caption: 'Detection and alarm control panel integration supporting early warning and release control',
        width: 1280,
        height: 853,
        objectPosition: 'object-top',
      },
    ],
  },
  {
    slug: 'cctv-systems',
    navLabel: 'CCTV Cameras',
    title: 'CCTV Camera Systems',
    tagline: 'Advanced Video Surveillance & Security Solutions',
    shortDescription:
      'IP and HD analog cameras, NVR/DVR recording, night vision, PTZ coverage and mobile remote monitoring setup.',
    icon: 'camera',
    cardImage: {
      src: '/assets/optimized/cctv_4_8e6cca73.webp',
      alt: 'Live multi-camera CCTV surveillance display showing parking and indoor corridors',
      caption: 'Live multi-channel CCTV monitoring installed for commercial premises',
      width: 1080,
      height: 1080,
    },
    introParagraphs: [
      'BILTECH SECURITY LTD provides professional CCTV Camera Systems designed to protect homes, businesses, offices, industries, and other important facilities.',
      'Our CCTV solutions help monitor activities, prevent unauthorized access, detect suspicious behavior, and provide recorded video evidence when needed.',
      'We offer modern surveillance systems with high-quality video recording, remote monitoring, night vision, and reliable security features.',
    ],
    solutionsHeading: 'Our CCTV Solutions',
    solutions: [
      {
        number: '01',
        title: 'IP Camera Systems',
        description:
          'IP cameras use network connectivity to transmit high-quality digital video. They support advanced features such as remote viewing, motion detection, and integration with network video recorders (NVRs).',
      },
      {
        number: '02',
        title: 'HD Analog Camera Systems',
        description:
          'HD analog cameras provide reliable video surveillance using coaxial cabling and DVR recording systems. They are suitable for residential, commercial, and industrial security applications.',
      },
      {
        number: '03',
        title: 'Network Video Recorders (NVR)',
        description:
          'NVR systems record and manage video footage from IP cameras over a network, allowing users to view live footage and access recorded videos.',
      },
      {
        number: '04',
        title: 'Digital Video Recorders (DVR)',
        description:
          'DVR systems record and store video footage from analog CCTV cameras, providing centralized monitoring and playback.',
      },
      {
        number: '05',
        title: 'Night Vision Cameras',
        description:
          'Infrared (IR) cameras provide visibility in low-light and dark environments, helping maintain surveillance throughout the day and night.',
      },
      {
        number: '06',
        title: 'PTZ Cameras',
        description:
          'Pan-Tilt-Zoom cameras allow operators to remotely control camera movement and zoom, providing flexible monitoring of large areas.',
      },
      {
        number: '07',
        title: 'Remote Monitoring',
        description:
          'Our CCTV solutions allow authorized users to monitor their properties remotely using smartphones, tablets, and computers through supported applications.',
      },
    ],
    servicesHeading: 'Our CCTV Services',
    services: [
      'CCTV Camera Installation.',
      'IP and HD Analog Camera Configuration.',
      'DVR and NVR Installation.',
      'Network Configuration and Remote Viewing Setup.',
      'CCTV System Maintenance.',
      'Camera Troubleshooting and Repairs.',
      'Storage and Recording Configuration.',
      'CCTV System Upgrades and Expansion.',
    ],
    whyChooseHeading: 'Why Choose BILTECH SECURITY LTD?',
    whyChoose: [
      'Professional CCTV installation.',
      'High-quality surveillance equipment.',
      'Reliable security solutions.',
      'Remote monitoring configuration.',
      'Technical support and maintenance.',
      'Customized security solutions for every property.',
    ],
    ctaHeading: 'Secure Your Property Today',
    ctaParagraphs: [
      "Don't leave your security to chance. Let BILTECH SECURITY LTD provide you with reliable CCTV surveillance solutions to protect your home, business, employees, and valuable assets.",
    ],
    closingMotto: 'BILTECH SECURITY LTD – Your Security, Our Priority.',
    whatsappMessage:
      'Hello BILTECH SECURITY, I would like to ask about your CCTV Camera Systems installation and maintenance.',
    gallery: [
      {
        src: '/assets/optimized/cctv_4_8e6cca73.webp',
        alt: 'Wall-mounted CCTV screen displaying live parking area and corridor feeds',
        caption: 'Wall-mounted live surveillance screen covering parking, entrance and corridors',
        width: 1080,
        height: 1080,
      },
      {
        src: '/assets/optimized/Image_1_54311ea7.webp',
        alt: '16-channel CCTV monitor covering a large hall, exterior grounds and waiting room',
        caption: '16-channel surveillance monitoring for large halls, compounds and waiting rooms',
        width: 1040,
        height: 780,
      },
      {
        src: '/assets/optimized/cctv_2_d1380de2.webp',
        alt: 'Multi-camera CCTV screen displaying residential exterior and interior rooms during commissioning',
        caption: 'Indoor and perimeter camera feeds configured during site commissioning',
        width: 1016,
        height: 762,
      },
      {
        src: '/assets/optimized/cctv_5_077edba3.webp',
        alt: 'Multi-camera monitor showing school or office walkways and courtyard perimeter',
        caption: 'Campus walkway and outdoor perimeter monitoring system',
        width: 1080,
        height: 1080,
      },
      {
        src: '/assets/optimized/cctv_with_rack_3_143bb1f6.webp',
        alt: 'Floor-standing network cabinet rack with NVR recorder and live CCTV monitor',
        caption: 'Centralized equipment rack, structured cabling and live NVR monitoring screen',
        width: 762,
        height: 1016,
      },
      {
        src: '/assets/optimized/founder_at_work_6c0d3720.webp',
        alt: 'BILTECH SECURITY LTD engineer configuring a live multi-channel CCTV monitoring display',
        caption: 'On-site configuration and camera feed verification beside the server rack',
        width: 1040,
        height: 780,
        objectPosition: 'object-top',
      },
    ],
  },
  {
    slug: 'fire-alarm',
    navLabel: 'Fire Alarms',
    title: 'Fire Alarm Systems',
    tagline: 'Advanced Fire Detection & Alarm Solutions',
    shortDescription:
      'Addressable and conventional fire alarm panels, smoke and heat detectors, manual call points, sounders and beam detectors.',
    icon: 'bell',
    cardImage: {
      src: '/assets/optimized/engineer_at_work_best_quality_caf9e9c2.webp',
      alt: 'Technician inspecting a red fire alarm control panel, sounder and break-glass manual call point',
      caption: 'Fire alarm control panel, sounder and break-glass call point servicing',
      width: 1280,
      height: 853,
      objectPosition: 'object-top',
    },
    introParagraphs: [
      'BILTECH SECURITY LTD provides professional Fire Alarm System solutions designed to detect fire hazards at an early stage and provide immediate warnings to occupants, helping protect lives, buildings, and valuable property.',
      'Our fire alarm systems use advanced detection devices to identify smoke, heat, and other signs of fire. Once a fire condition is detected, the system activates audible and visual alarms to alert occupants and support a quick emergency response.',
    ],
    solutionsHeading: 'Our Fire Alarm Solutions',
    solutions: [
      {
        number: '01',
        title: 'Addressable Fire Alarm Systems',
        description:
          'Addressable fire alarm systems identify the exact location or address of an activated detector or device, making it easier to locate fire incidents and respond quickly.',
      },
      {
        number: '02',
        title: 'Conventional Fire Alarm Systems',
        description:
          'Conventional systems divide buildings into different detection zones. When a fire is detected, the control panel identifies the affected zone.',
      },
      {
        number: '03',
        title: 'Fire Alarm Control Panels',
        description:
          'The fire alarm control panel is the central unit that monitors detectors, processes alarm signals, displays system conditions, and activates notification devices.',
      },
      {
        number: '04',
        title: 'Smoke Detectors',
        description:
          'Smoke detectors identify smoke particles in the surrounding environment and send signals to the fire alarm control panel when smoke is detected.',
      },
      {
        number: '05',
        title: 'Heat Detectors',
        description:
          'Heat detectors respond to temperature increases or fixed temperature thresholds, depending on the detector type. They are suitable for environments where smoke detectors may not be appropriate.',
      },
      {
        number: '06',
        title: 'Manual Call Points',
        description:
          'Manual call points allow people to manually activate the fire alarm when they discover a fire emergency.',
      },
      {
        number: '07',
        title: 'Sounders and Strobe Lights',
        description:
          'Sounders provide audible warnings, while visual strobe lights alert occupants, including people who may not hear the alarm.',
      },
      {
        number: '08',
        title: 'Beam Detectors',
        description:
          'Beam detectors use an infrared beam to detect smoke across large open spaces such as warehouses, factories, and commercial buildings.',
      },
    ],
    servicesHeading: 'Our Fire Alarm Services',
    services: [
      'Fire Alarm System Design and Installation.',
      'Addressable and Conventional Fire Alarm Installation.',
      'Fire Alarm Panel Programming and Configuration.',
      'Smoke and Heat Detector Installation.',
      'Manual Call Point and Sounder Installation.',
      'Fire Alarm Testing and Commissioning.',
      'Preventive Maintenance and Inspection.',
      'System Troubleshooting and Repairs.',
      'Fire Alarm System Upgrades.',
    ],
    whyChooseHeading: 'Why Choose BILTECH SECURITY LTD?',
    whyChoose: [
      'Professional installation and configuration.',
      'Reliable fire detection solutions.',
      'Quality fire alarm equipment.',
      'Experienced technical support.',
      'Preventive maintenance services.',
      'Customized solutions for residential, commercial, and industrial facilities.',
    ],
    ctaHeading: 'Protect Lives. Prevent Fire Disasters.',
    ctaParagraphs: [
      'Early fire detection can make a critical difference during an emergency. Choose BILTECH SECURITY LTD for reliable Fire Alarm System installation, maintenance, and technical support.',
    ],
    closingMotto: 'BILTECH SECURITY LTD – Your Safety, Our Priority.',
    whatsappMessage:
      'Hello BILTECH SECURITY, I would like to ask about your Fire Alarm Systems installation and maintenance.',
    gallery: [
      {
        src: '/assets/optimized/engineer_at_work_best_quality_caf9e9c2.webp',
        alt: 'Technician inspecting open red fire alarm control panel, sounder and break-glass call point',
        caption: 'Fire alarm control panel programming, sounder check and manual break-glass unit',
        width: 1280,
        height: 853,
        objectPosition: 'object-top',
      },
      {
        src: '/assets/optimized/engineer_at_work_cfba987e.webp',
        alt: 'Technician wiring a red wall-mounted manual call point module',
        caption: 'Wiring and testing a wall-mounted fire alarm manual call point',
        width: 1080,
        height: 1080,
        objectPosition: 'object-top',
      },
      {
        src: '/assets/optimized/engineer_at_work_with_company_name_on_back_best_quality_picture_4436e279.webp',
        alt: 'Ceiling smoke detector installed beside fire protection hardware',
        caption: 'Ceiling-mounted smoke detector paired with fire protection infrastructure',
        width: 1280,
        height: 960,
        objectPosition: 'object-top',
      },
    ],
  },
  {
    slug: 'fire-extinguishers',
    navLabel: 'Fire Extinguishers',
    title: 'Fire Extinguishers',
    tagline: 'Reliable Fire Protection & Safety Equipment',
    shortDescription:
      'ABC Dry Powder, CO₂, Foam, Water and Wet Chemical extinguishers — supply, placement, inspection, refilling and testing.',
    icon: 'extinguisher',
    cardImage: {
      src: '/assets/optimized/fire_extinguishers_best_quality_picture_199a215d.webp',
      alt: 'Lineup of CO2, dry powder, foam, water and wheeled fire extinguishers',
      caption: 'Full range of CO₂, Dry Powder, Foam, Water and wheeled fire extinguishers',
      width: 1280,
      height: 960,
    },
    introParagraphs: [
      'BILTECH SECURITY LTD provides professional fire extinguisher supply, installation, inspection, servicing, and maintenance solutions designed to protect people, buildings, businesses, and valuable assets against fire hazards.',
      'Fire extinguishers are essential first-response firefighting equipment used to control or extinguish small fires during their early stages, provided it is safe to do so and the correct extinguisher is selected for the type of fire.',
      'We provide different types of fire extinguishers suitable for residential, commercial, industrial, and institutional environments.',
    ],
    solutionsHeading: 'Types of Fire Extinguishers',
    solutions: [
      {
        number: '01',
        title: 'ABC Dry Powder Fire Extinguishers',
        description:
          'ABC Dry Powder extinguishers are suitable for Class A fires involving ordinary combustible materials, Class B fires involving flammable liquids, and Class C fires involving flammable gases under the applicable classification system. They are widely used in offices, warehouses, workshops, vehicles, and commercial buildings.',
      },
      {
        number: '02',
        title: 'CO₂ Fire Extinguishers',
        description:
          'Carbon Dioxide (CO₂) extinguishers are mainly used for flammable liquid fires and fires involving energized electrical equipment. They extinguish fires by reducing oxygen availability around the flames and provide clean discharge without leaving powder residue. Suitable for server rooms, electrical rooms, laboratories, and offices.',
      },
      {
        number: '03',
        title: 'Foam Fire Extinguishers',
        description:
          'Foam extinguishers are commonly used for Class A fires and flammable liquid fires. They help suppress flames by forming a blanket over the burning liquid and cooling the burning material. Suitable for selected commercial and industrial environments.',
      },
      {
        number: '04',
        title: 'Water Fire Extinguishers',
        description:
          'Water extinguishers are designed mainly for Class A fires involving materials such as paper, wood, textiles, and other ordinary combustibles. They should never be used on energized electrical equipment or flammable liquid fires.',
      },
      {
        number: '05',
        title: 'Wet Chemical Fire Extinguishers',
        description:
          'Wet Chemical extinguishers are specially designed for Class F cooking oil and fat fires. They are commonly installed in commercial kitchens, restaurants, hotels, and food preparation areas.',
      },
    ],
    servicesHeading: 'Our Fire Extinguisher Services',
    detailedServices: [
      {
        title: 'Supply of Fire Extinguishers',
        description:
          'We supply different types and capacities of fire extinguishers according to the fire risks and protection requirements of each facility.',
      },
      {
        title: 'Installation & Placement',
        description:
          'We install and position fire extinguishers in accessible and clearly identified locations according to applicable fire safety requirements.',
      },
      {
        title: 'Inspection & Maintenance',
        description:
          'We provide routine inspections to check extinguisher condition, pressure gauges, safety pins, seals, hoses, labels, and overall equipment condition.',
      },
      {
        title: 'Refilling & Recharging',
        description:
          'We provide servicing and recharging of fire extinguishers according to manufacturer instructions and applicable standards.',
      },
      {
        title: 'Hydrostatic Testing',
        description:
          'We support pressure testing of eligible extinguisher cylinders in accordance with applicable inspection intervals and manufacturer requirements.',
      },
      {
        title: 'Fire Safety Consultation',
        description:
          'We help clients identify suitable extinguisher types, capacities, and locations based on their fire risks and building requirements.',
      },
    ],
    whyChooseHeading: 'Why Choose BILTECH SECURITY LTD?',
    whyChoose: [
      'Professional fire safety equipment services.',
      'Quality fire extinguishers and accessories.',
      'Experienced technical support.',
      'Reliable inspection and maintenance.',
      'Proper installation and placement.',
      'Solutions for residential, commercial, and industrial facilities.',
    ],
    ctaHeading: 'Protect Your People and Property',
    ctaParagraphs: [
      'Fire safety starts with proper preparation. Ensure your facility is equipped with the right fire extinguishers and that all equipment is regularly inspected and maintained.',
      'Contact BILTECH SECURITY LTD today for fire extinguisher supply, installation, inspection, maintenance, and refilling services.',
    ],
    closingMotto: 'BILTECH SECURITY LTD – Protecting Lives, Property and Businesses.',
    whatsappMessage:
      'Hello BILTECH SECURITY, I would like to ask about Fire Extinguisher supply, refilling, inspection and maintenance.',
    gallery: [
      {
        src: '/assets/optimized/fire_extinguishers_best_quality_picture_199a215d.webp',
        alt: 'Complete display of CO2, dry powder, foam, water and wheeled trolley extinguishers',
        caption: 'CO₂, Dry Powder, Foam, Water and heavy-duty wheeled fire extinguishers',
        width: 1280,
        height: 960,
      },
      {
        src: '/assets/optimized/Fire_extinguishers_aceef54e.webp',
        alt: 'Technicians inspecting a large batch of portable and wheeled fire extinguishers',
        caption: 'Bulk inspection and servicing of portable and wheeled extinguishers',
        width: 1016,
        height: 762,
      },
      {
        src: '/assets/optimized/fire_extinguishers_5_5648c5a1.webp',
        alt: 'Wheeled trolley extinguishers and portable cylinders lined up for maintenance',
        caption: 'Wheeled trolley and portable units prepared during scheduled servicing',
        width: 1016,
        height: 762,
      },
      {
        src: '/assets/optimized/fire_extingushers_2_66969e0e.webp',
        alt: 'BILTECH technicians servicing fire extinguisher valves and hoses on site',
        caption: 'On-site servicing, hose replacement and pressure verification',
        width: 762,
        height: 1016,
      },
      {
        src: '/assets/optimized/fire_extingushers_3_a136109a.webp',
        alt: 'Freshly serviced and tagged powder fire extinguishers ready for delivery',
        caption: 'Serviced and safety-tagged ABC Dry Powder extinguishers ready for placement',
        width: 762,
        height: 1016,
      },
    ],
  },
  {
    slug: 'access-control',
    navLabel: 'Access Control',
    title: 'Access Control & Time and Attendance Systems',
    tagline: 'Smart Access Management & Workforce Monitoring Solutions',
    shortDescription:
      'Biometric fingerprint, facial recognition, RFID cards, PIN keypads, magnetic locks and employee attendance tracking.',
    icon: 'lock',
    cardImage: {
      src: '/assets/optimized/acces_control_door_lock_a28bd02c.webp',
      alt: 'Biometric fingerprint and keypad access control terminal mounted beside an office door',
      caption: 'Biometric fingerprint & keypad door access control terminal',
      width: 1080,
      height: 1080,
    },
    introParagraphs: [
      'BILTECH SECURITY LTD provides advanced Access Control and Time & Attendance solutions designed to improve building security, control employee access, monitor attendance, and enhance workplace management.',
      'Our systems use modern biometric technology, fingerprint recognition, facial recognition, RFID cards, PIN codes, and intelligent management software to provide secure and efficient access management for residential, commercial, and industrial facilities.',
    ],
    subsections: [
      {
        heading: '1. Access Control Systems',
        subtitle: 'Advanced Door Access & Security Management',
        introParagraphs: [
          'Access Control Systems are electronic security solutions designed to control who is allowed to enter or exit a building, room, office, or restricted area.',
          'These systems allow authorized individuals to gain access using fingerprints, facial recognition, RFID cards, PIN codes, or other approved credentials. They help prevent unauthorized entry while providing better control, monitoring, and management of building security.',
        ],
        solutionsHeading: 'Our Access Control Solutions',
        solutions: [
          {
            number: '01',
            title: 'Biometric Fingerprint Access Control',
            description:
              'Fingerprint access control systems identify authorized individuals using their unique fingerprint patterns. Users simply place their fingers on the biometric reader to gain access.',
          },
          {
            number: '02',
            title: 'Facial Recognition Access Control',
            description:
              'Facial recognition systems use advanced biometric technology to identify individuals by analyzing their facial features. They provide convenient, contactless access authentication.',
          },
          {
            number: '03',
            title: 'RFID Card Access Control',
            description:
              'RFID access control systems allow authorized users to enter secured areas by presenting an assigned proximity card or RFID tag to a card reader.',
          },
          {
            number: '04',
            title: 'PIN Code Access Control',
            description:
              'PIN-based access systems allow users to gain entry by entering an authorized security code on a keypad.',
          },
          {
            number: '05',
            title: 'Electromagnetic Magnetic Lock Systems',
            description:
              'Electromagnetic locks use magnetic force to secure doors electronically. They can be integrated with fingerprint readers, RFID card readers, exit buttons, and access control panels.',
          },
          {
            number: '06',
            title: 'Electric Bolt Locks',
            description:
              'Electric bolt locks provide electronic door locking and unlocking functionality and can be integrated into access control systems.',
          },
          {
            number: '07',
            title: 'Access Control Panels',
            description:
              'Access control panels are the central management units that process authorization signals and control connected door locks, readers, and other access devices.',
          },
          {
            number: '08',
            title: 'Exit Buttons and Emergency Door Release',
            description:
              'Exit buttons allow authorized occupants to unlock controlled doors from inside. Emergency door release devices provide an appropriate means of releasing doors during emergencies, according to the applicable life-safety requirements.',
          },
        ],
        servicesHeading: 'Access Control Services',
        services: [
          'Access Control System Design and Installation.',
          'Fingerprint and Facial Recognition Configuration.',
          'RFID Card Reader Installation.',
          'Magnetic Lock and Electric Bolt Installation.',
          'Access Control Panel Configuration.',
          'Door Access Programming.',
          'Exit Button and Emergency Release Installation.',
          'Access Control Software Configuration.',
          'System Integration and Upgrades.',
          'Preventive Maintenance and Troubleshooting.',
        ],
      },
      {
        heading: '2. Time and Attendance Systems',
        subtitle: 'Intelligent Employee Attendance & Workforce Management',
        introParagraphs: [
          'Time and Attendance Systems are designed to record and manage employee working hours, attendance, arrival times, departure times, and working schedules.',
          'These systems help organizations improve workforce management, reduce attendance fraud, monitor punctuality, and generate accurate attendance reports. Employees can register their attendance using fingerprint recognition, facial recognition, RFID cards, or PIN authentication.',
        ],
        solutionsHeading: 'Our Time and Attendance Solutions',
        solutions: [
          {
            number: '01',
            title: 'Fingerprint Time Attendance Systems',
            description:
              'Fingerprint attendance machines record employee clock-in and clock-out times using biometric fingerprint verification. Each employee can be registered with a unique fingerprint for reliable attendance identification.',
          },
          {
            number: '02',
            title: 'Facial Recognition Attendance Systems',
            description:
              'Facial recognition attendance terminals identify employees through facial authentication without requiring physical contact with the device.',
          },
          {
            number: '03',
            title: 'RFID Card Attendance Systems',
            description:
              'Employees use assigned RFID cards to record their arrival and departure times by presenting their cards to an attendance reader.',
          },
          {
            number: '04',
            title: 'PIN-Based Attendance Systems',
            description:
              'Employees enter their assigned identification numbers or PIN codes to register their attendance.',
          },
          {
            number: '05',
            title: 'Employee Attendance Management Software',
            description:
              'Attendance management software collects and processes attendance records, allowing administrators and HR departments to monitor employee attendance and generate reports.',
          },
          {
            number: '06',
            title: 'Working Hours and Shift Management',
            description:
              'The system allows organizations to configure working schedules, shifts, overtime rules, lateness records, and employee attendance policies.',
          },
          {
            number: '07',
            title: 'Attendance Reporting and Monitoring',
            description:
              'Administrators can generate attendance reports showing employee clock-in times, clock-out times, absences, late arrivals, and working hours.',
          },
        ],
        servicesHeading: 'Time and Attendance Services',
        services: [
          'Time and Attendance System Installation.',
          'Fingerprint Attendance Machine Configuration.',
          'Facial Recognition Attendance Installation.',
          'RFID Attendance System Configuration.',
          'Employee Registration and Enrollment.',
          'Attendance Software Installation and Setup.',
          'Working Hours and Shift Configuration.',
          'Employee Attendance Report Configuration.',
          'System Integration and Upgrades.',
          'Maintenance and Technical Support.',
        ],
      },
    ],
    whyChooseHeading: 'Why Choose BILTECH SECURITY LTD?',
    whyChoose: [
      'Professional Installation and Configuration.',
      'Modern Biometric Security Technology.',
      'Reliable Access Management Solutions.',
      'Efficient Employee Attendance Monitoring.',
      'Customized Security Solutions.',
      'Preventive Maintenance and Technical Support.',
      'Integration with Existing Security Systems.',
    ],
    targetClients: [
      'Corporate Offices.',
      'Banks and Financial Institutions.',
      'Schools and Universities.',
      'Hospitals and Healthcare Facilities.',
      'Hotels and Hospitality Businesses.',
      'Factories and Industrial Facilities.',
      'Government Institutions.',
      'Residential and Commercial Buildings.',
    ],
    ctaHeading: 'Secure Access. Smarter Workforce Management.',
    ctaParagraphs: [
      'Take control of your building security and employee attendance with modern technology.',
      'Contact BILTECH SECURITY LTD today for professional Access Control and Time & Attendance System installation, configuration, maintenance, and technical support.',
    ],
    closingMotto: 'BILTECH SECURITY LTD – Your Security, Our Priority.',
    whatsappMessage:
      'Hello BILTECH SECURITY, I would like to ask about your Access Control and Time & Attendance Systems.',
    gallery: [
      {
        src: '/assets/optimized/acces_control_door_lock_a28bd02c.webp',
        alt: 'Installed biometric fingerprint and keypad access control terminal beside a door',
        caption: 'Biometric fingerprint & keypad terminal installed for controlled door entry',
        width: 1080,
        height: 1080,
      },
      {
        src: '/assets/optimized/cctv_with_rack_3_143bb1f6.webp',
        alt: 'Network cabinet rack housing centralized security controllers and structured cables',
        caption: 'Structured cabling and rack integration for access control and network hardware',
        width: 762,
        height: 1016,
      },
      {
        src: '/assets/optimized/engineer_at_work_cfba987e.webp',
        alt: 'Technician terminating low-voltage security system wiring on a wall',
        caption: 'On-site wiring and low-voltage device configuration',
        width: 1080,
        height: 1080,
        objectPosition: 'object-top',
      },
    ],
  },
  {
    slug: 'intruder-alarm',
    navLabel: 'Intruder Alarms',
    title: 'Intruder Alarm Systems',
    tagline: 'Advanced Intrusion Detection & Security Solutions',
    shortDescription:
      'Intruder alarm panels, PIR motion sensors, door/window contacts, glass break detectors, sirens and GSM/IP alerts.',
    icon: 'shield',
    cardImage: {
      src: '/assets/optimized/engineer_at_work_cfba987e.webp',
      alt: 'Technician wiring and testing a wall-mounted alarm device',
      caption: 'Wall-mounted alarm device wiring and testing on site',
      width: 1080,
      height: 1080,
      objectPosition: 'object-top',
    },
    introParagraphs: [
      'BILTECH SECURITY LTD provides professional Intruder Alarm Systems designed to protect homes, offices, commercial buildings, and industrial facilities against unauthorized access and intrusion.',
      'Our systems use advanced detection devices to identify suspicious movements and unauthorized entry, triggering audible alarms and sending notifications to authorized users.',
    ],
    solutionsHeading: 'Our Intruder Alarm Solutions',
    solutions: [
      {
        number: '01',
        title: 'Intruder Alarm Control Panels',
        description: 'Central units for monitoring and controlling the alarm system.',
      },
      {
        number: '02',
        title: 'PIR Motion Detectors',
        description: 'Detect movement within protected areas.',
      },
      {
        number: '03',
        title: 'Magnetic Door & Window Contacts',
        description: 'Detect unauthorized opening of doors and windows.',
      },
      {
        number: '04',
        title: 'Glass Break Detectors',
        description: 'Detect glass-breaking activities.',
      },
      {
        number: '05',
        title: 'Indoor & Outdoor Sirens',
        description: 'Provide audible warnings during security breaches.',
      },
      {
        number: '06',
        title: 'GSM & IP Communication Modules',
        description: 'Send alarm notifications to authorized users.',
      },
      {
        number: '07',
        title: 'Wired & Wireless Alarm Systems',
        description: 'Flexible security solutions for different buildings.',
      },
    ],
    servicesHeading: 'Our Services',
    services: [
      'Intruder Alarm System Installation.',
      'Alarm Panel Programming and Configuration.',
      'Detector and Siren Installation.',
      'GSM and IP Communication Setup.',
      'System Testing and Commissioning.',
      'Preventive Maintenance and Inspection.',
      'Troubleshooting and Repairs.',
    ],
    whyChooseHeading: 'Why Choose BILTECH SECURITY LTD?',
    whyChoose: [
      'Professional installation and alarm programming.',
      'Reliable intrusion detection for homes and businesses.',
      'Wired and wireless options suited to each property.',
      'Responsive testing, maintenance and troubleshooting.',
      'Direct phone and WhatsApp technical support.',
    ],
    ctaHeading: 'Secure Your Property Today',
    ctaParagraphs: [
      'Protect your home and business with reliable intrusion detection solutions from BILTECH SECURITY LTD.',
    ],
    closingMotto: 'BILTECH SECURITY LTD – Your Security, Our Priority.',
    whatsappMessage:
      'Hello BILTECH SECURITY, I would like to ask about your Intruder Alarm Systems installation and maintenance.',
    gallery: [
      {
        src: '/assets/optimized/engineer_at_work_cfba987e.webp',
        alt: 'Technician configuring and wiring a wall-mounted security alarm box',
        caption: 'Precision alarm module wiring and termination inside commercial premises',
        width: 1080,
        height: 1080,
        objectPosition: 'object-top',
      },
      {
        src: '/assets/optimized/cctv_4_8e6cca73.webp',
        alt: 'Multi-camera monitoring screen complementing perimeter intrusion detection',
        caption: 'Visual verification pairing CCTV surveillance with intrusion monitoring',
        width: 1080,
        height: 1080,
      },
      {
        src: '/assets/optimized/cctv_with_rack_3_143bb1f6.webp',
        alt: 'Centralized security rack housing alarm, network and recording hardware',
        caption: 'Centralized equipment rack for alarm, network and recording hardware',
        width: 762,
        height: 1016,
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServicePageData | undefined {
  return SERVICE_PAGES.find((s) => s.slug === slug);
}
