/**
 * ============================================================================
 * NSS TECHO – MSU BARODA: CENTRAL EDITABLE CONTENT & LOGO CONFIGURATION
 * ============================================================================
 * Update this single file to replace:
 *   1. Official NSS Techo & MSU Baroda logo file paths
 *   2. Organization intro, vision, mission, and editable statistics
 *   3. Team members (Faculty Coordinator, Programme Officer, Student Coordinators, Volunteers)
 *   4. Activities, Events, Gallery items, and Contact placeholders
 * ============================================================================
 */

export const SITE_IMAGES = {
  heroCampus: '/assets/aistudio/MSU_TECHO.PDF2_dbcd4fbb.jpeg',
  heroVolunteering: '/src/assets/images/hero_nss_volunteering_1797589518774.jpg',
  treePlantation: '/src/assets/images/activity_tree_plantation_1797589516920.jpg',
  cleanlinessDrive: '/src/assets/images/activity_cleanliness_drive_1797589517931.jpg',
  educationOutreach: '/src/assets/images/activity_education_outreach_1797589519463.jpg',
  bloodHealthCamp: '/src/assets/images/activity_blood_health_camp_1797589519949.jpg',
  ruralNssCamp: '/src/assets/images/event_rural_nss_camp_1797589516918.jpg',
  selfDefenceCamp: '/src/assets/images/event_self_defence_camp_1797748234125.jpg',
} as const;

export interface LogoConfig {
  /**
   * Place your exact logo files inside `/public/logos/` and set the path here,
   * e.g. '/logos/nss-techo-logo.png' or '/logos/msu-baroda-logo.png'.
   * Leave as null to display the clearly marked placeholder slot.
   */
  nssTechoLogoUrl: string | null;
  msuBarodaLogoUrl: string | null;
  nssTechoAlt: string;
  msuBarodaAlt: string;
}

export const LOGO_CONFIG: LogoConfig = {
  nssTechoLogoUrl: '/assets/aistudio/NSS_Techo_Logo_7a714e89.png',
  msuBarodaLogoUrl: '/assets/aistudio/MSU_Logo.jpg_844ad42c.jpeg',
  nssTechoAlt: 'NSS Techo Official Logo',
  msuBarodaAlt: 'The Maharaja Sayajirao University of Baroda Official Logo',
};

export const SITE_INFO = {
  unitName: 'NSS Techo',
  universityName: 'The Maharaja Sayajirao University of Baroda',
  universityShort: 'MSU Baroda',
  location: 'Vadodara, Gujarat, India',
  motto: 'Not Me, But You',
  heroSubheading: 'Empowering Youth Through Community Service',
  heroDescription:
    'The National Service Scheme (NSS) unit of Faculty of Technology and Engineering at The Maharaja Sayajirao University of Baroda, uniting students for purposeful civic engagement, sustainable action, and inclusive community development.',
  copyrightText:
    '© 2026 NSS Techo – The Maharaja Sayajirao University of Baroda, Vadodara. All rights reserved.',
};

export interface ImpactStat {
  id: string;
  value: number;
  suffix: string;
  label: string;
  note: string;
}

/**
 * Editable placeholder statistics for layout preview.
 * Replace these numbers with verified annual unit figures from NSS Techo records.
 */
export const IMPACT_STATS: ImpactStat[] = [
  {
    id: 'volunteers',
    value: 150,
    suffix: '+',
    label: 'Student Volunteers',
    note: 'Active unit volunteers',
  },
  {
    id: 'drives',
    value: 25,
    suffix: '+',
    label: 'Community Drives',
    note: 'Annual campus & outreach drives',
  },
];

export type EventStatus = 'Upcoming' | 'Ongoing' | 'Past';

export interface UnifiedEventPhoto {
  id: string;
  src: string;
  alt: string;
  caption?: string;
}

export interface UnifiedEvent {
  id: string;
  title: string;
  year: number | null;
  date: string | null;
  category: string;
  status?: EventStatus;
  location?: string;
  description: string;
  highlights?: string[];
  coverOverlayText?: string;
  coverImage: string;
  coverAlt: string;
  photos: UnifiedEventPhoto[];
}

/**
 * Unified Events, Activities & Gallery Data.
 * Add a real numeric `year` (e.g. 2026, 2025) and confirmed `date` as events are verified.
 * Entries without a verified year automatically appear under `ALL` and `OTHER`.
 */
export const UNIFIED_EVENTS_DATA: UnifiedEvent[] = [
  {
    id: 'aanganwadi-2026',
    title: 'Aanganwadi 2026',
    year: 2026,
    date: null,
    category: 'Community Outreach',
    coverOverlayText: 'Aanganwadi 2026',
    description:
      'Joyful drawing and coloring session with young children during the NSS Techo Aanganwadi 2026 outreach visit.',
    coverImage: '/assets/aistudio/image_014061b2.png',
    coverAlt: 'Children participating in coloring activities during Aanganwadi 2026',
    photos: [
      {
        id: 'aw-1',
        src: '/assets/aistudio/image_014061b2.png',
        alt: 'Young children seated outdoors coloring sheets during Aanganwadi 2026',
        caption: 'Aanganwadi 2026',
      },
      {
        id: 'aw-2',
        src: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_5.25.40_PM__1__e942a655.jpeg',
        alt: 'Children drawing with crayons during Aanganwadi 2026 outreach',
        caption: 'Aanganwadi 2026',
      },
      {
        id: 'aw-3',
        src: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_5.25.40_PM__2__8861f747.jpeg',
        alt: 'Group of children coloring together during Aanganwadi 2026',
        caption: 'Aanganwadi 2026',
      },
    ],
  },
  {
    id: 'janmashtami-2026',
    title: 'Janmashtami 2026',
    year: 2026,
    date: null,
    category: 'Cultural & Community',
    coverOverlayText: 'Janmashtami 2026',
    description:
      'Janmashtami 2026 celebration with children and NSS Techo volunteers, featuring a decorated shrine and joyful community gathering.',
    coverImage: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_5.28.58_PM_3e3ce3d7.jpeg',
    coverAlt: 'Decorated Janmashtami 2026 shrine with baby Krishna portrait, flute, and floral garlands',
    photos: [
      {
        id: 'jm-1',
        src: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_5.28.58_PM_3e3ce3d7.jpeg',
        alt: 'Decorated Janmashtami 2026 shrine with baby Krishna portrait, flute, and floral garlands',
        caption: 'Janmashtami 2026',
      },
      {
        id: 'jm-2',
        src: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_5.28.39_PM_93425628.jpeg',
        alt: 'Children and NSS Techo volunteers gathered outdoors for Janmashtami 2026',
        caption: 'Janmashtami 2026',
      },
      {
        id: 'jm-3',
        src: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_5.27.44_PM_e7a8cd61.jpeg',
        alt: 'Group photo of children and volunteers celebrating Janmashtami 2026',
        caption: 'Janmashtami 2026',
      },
    ],
  },
  {
    id: 'don-bosco-visit-2026',
    title: 'Don Bosco Visit 2026 – Rakshabandhan Celebration',
    year: 2026,
    date: null,
    category: 'Community Outreach',
    coverOverlayText: 'Don Bosco Visit 2026',
    description:
      'NSS Techo volunteers visited Don Bosco to celebrate Rakshabandhan with the children, tying rakhis and sharing joyful moments of warmth and togetherness.',
    coverImage: '/assets/aistudio/image_36f80467.png',
    coverAlt: 'NSS Techo volunteers group photo with the official banner at Don Bosco',
    photos: [
      {
        id: 'db-1',
        src: '/assets/aistudio/image_36f80467.png',
        alt: 'NSS Techo volunteers group photo with the official banner at Don Bosco',
        caption: 'Don Bosco Visit 2026 – Rakshabandhan Celebration',
      },
      {
        id: 'db-2',
        src: '/assets/aistudio/image_49a7b717.png',
        alt: 'Volunteer tying a rakhi to a child during Rakshabandhan celebration at Don Bosco',
        caption: 'Don Bosco Visit 2026 – Rakshabandhan Celebration',
      },
      {
        id: 'db-3',
        src: '/assets/aistudio/image_07058c7d.png',
        alt: 'Volunteers and children smiling together during the Don Bosco visit',
        caption: 'Don Bosco Visit 2026 – Rakshabandhan Celebration',
      },
    ],
  },
  {
    id: '15-august-2026',
    title: '15 August 2026',
    year: 2026,
    date: '15 August 2026',
    category: 'National Celebration',
    coverOverlayText: '15 August 2026',
    description:
      'Independence Day celebration at The Maharaja Sayajirao University of Baroda featuring flag hoisting and participation by NSS Techo volunteers.',
    coverImage: '/assets/aistudio/image_6f0c0ae5.png',
    coverAlt: 'NSS Techo volunteers group photo on stage at MSU Baroda for 15 August 2026',
    photos: [
      {
        id: 'ind-1',
        src: '/assets/aistudio/image_6f0c0ae5.png',
        alt: 'NSS Techo volunteers group photo on stage at MSU Baroda for 15 August 2026',
        caption: '15 August 2026',
      },
      {
        id: 'ind-2',
        src: '/assets/aistudio/image_e48e38ae.png',
        alt: 'Students and volunteers gathered on the MSU Baroda ground for Independence Day',
        caption: '15 August 2026',
      },
      {
        id: 'ind-3',
        src: '/assets/aistudio/image_da57e04d.png',
        alt: 'Group photo beside the hoisted national flag on 15 August 2026',
        caption: '15 August 2026',
      },
    ],
  },
  {
    id: 'don-bosco-2026',
    title: 'Don Bosco 2026',
    year: 2026,
    date: null,
    category: 'Community Outreach',
    coverOverlayText: 'Don Bosco 2026',
    description:
      'NSS Techo volunteers spent quality time with children at Don Bosco, engaging in outdoor games and joyful community bonding.',
    coverImage: '/assets/aistudio/image_7276b82d.png',
    coverAlt: 'NSS Techo volunteers and children seated together in the Don Bosco courtyard',
    photos: [
      {
        id: 'db2-1',
        src: '/assets/aistudio/image_7276b82d.png',
        alt: 'NSS Techo volunteers and children seated together in the Don Bosco courtyard',
        caption: 'Don Bosco 2026',
      },
      {
        id: 'db2-2',
        src: '/assets/aistudio/image_08d7fb8c.png',
        alt: 'Volunteers and children on the sports ground with footballs at Don Bosco',
        caption: 'Don Bosco 2026',
      },
    ],
  },
  {
    id: 'sdc-2025',
    title: 'Self Defence Camp (SDC) 2025',
    year: 2025,
    date: '1st & 2nd March, 2025',
    location: 'Faculty of Technology and Engineering, MSU Baroda, Vadodara',
    category: 'Safety & Empowerment',
    coverOverlayText: 'SDC 2025',
    description:
      'A two-day Self Defence Camp organized by NSS Techo at the Faculty of Technology and Engineering, MSU Baroda, featuring live demonstrations and practical self-defence training for students.',
    coverImage: '/assets/aistudio/image_fc9b0088.png',
    coverAlt: 'Inaugural stage session of the Self Defence Camp 2025 at Faculty of Technology and Engineering, MSU Baroda',
    photos: [
      {
        id: 'sdc25-1',
        src: '/assets/aistudio/image_fc9b0088.png',
        alt: 'Inaugural stage session of the Self Defence Camp 2025 at MSU Baroda',
        caption: 'Self Defence Camp (SDC) 2025 – 1st & 2nd March, 2025',
      },
      {
        id: 'sdc25-2',
        src: '/assets/aistudio/image_a67d39ed.png',
        alt: 'Martial arts instructors demonstrating self-defence techniques on stage',
        caption: 'Self Defence Camp (SDC) 2025 – Live Demonstration',
      },
      {
        id: 'sdc25-3',
        src: '/assets/aistudio/image_b3f48c1f.png',
        alt: 'Students practicing self-defence techniques outdoors during SDC 2025',
        caption: 'Self Defence Camp (SDC) 2025 – Practice Session',
      },
    ],
  },
  {
    id: 'joy-of-giving-2025',
    title: 'Joy of Giving 2025',
    year: 2025,
    date: null,
    category: 'Community Outreach',
    coverOverlayText: 'Joy of Giving 2025',
    description:
      'A community donation and outreach drive by Team NSS Techo, sharing clothes and everyday essentials with local families and children.',
    coverImage: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_5.47.15_PM_76b96a84.jpeg',
    coverAlt: 'NSS Techo volunteers distributing clothes and essentials to local families during Joy of Giving 2025',
    photos: [
      {
        id: 'jog25-1',
        src: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_5.47.15_PM_76b96a84.jpeg',
        alt: 'NSS Techo volunteers distributing clothes and essentials to local families during Joy of Giving 2025',
        caption: 'Joy of Giving 2025',
      },
      {
        id: 'jog25-2',
        src: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_5.47.20_PM_0cfec42d.jpeg',
        alt: 'Team NSS Techo volunteers carrying out the Joy of Giving 2025 community drive',
        caption: 'Joy of Giving 2025',
      },
    ],
  },
  {
    id: 'ek-ped-maa-ke-naam-2024',
    title: 'Ek Ped Maa Ke Naam 2024',
    year: 2024,
    date: null,
    category: 'Environmental Action',
    coverOverlayText: 'Ek Ped Maa Ke Naam 2024',
    description:
      'A tree plantation drive under the Ek Ped Maa Ke Naam initiative, uniting NSS Techo volunteers, NCC cadets, and faculty for a greener campus.',
    coverImage: '/assets/aistudio/image_9c9b1161.png',
    coverAlt: 'NSS Techo volunteers and faculty group photo during Ek Ped Maa Ke Naam 2024 plantation drive',
    photos: [
      {
        id: 'epmkn-1',
        src: '/assets/aistudio/image_9c9b1161.png',
        alt: 'NSS Techo volunteers and faculty group photo during Ek Ped Maa Ke Naam 2024 plantation drive',
        caption: 'Ek Ped Maa Ke Naam 2024',
      },
      {
        id: 'epmkn-2',
        src: '/assets/aistudio/image_6df3cfb7.png',
        alt: 'NSS Techo volunteers, NCC cadets, and faculty gathered around the plantation bed',
        caption: 'Ek Ped Maa Ke Naam 2024',
      },
      {
        id: 'epmkn-3',
        src: '/assets/aistudio/image_7ef60eca.png',
        alt: 'Faculty and volunteer planting a sapling together during Ek Ped Maa Ke Naam 2024',
        caption: 'Ek Ped Maa Ke Naam 2024',
      },
    ],
  },
  {
    id: 'orphanage-2023',
    title: 'Orphanage 2023',
    year: 2023,
    date: null,
    category: 'Community Outreach',
    coverOverlayText: 'Orphanage 2023',
    description:
      'A heartwarming NSS Techo outreach visit featuring cake cutting, outdoor games, and joyful moments spent with the children.',
    coverImage: '/assets/aistudio/image_fbfb750e.png',
    coverAlt: 'Children cutting the NSS Techo cake together during the Orphanage 2023 visit',
    photos: [
      {
        id: 'orp23-1',
        src: '/assets/aistudio/image_fbfb750e.png',
        alt: 'Children cutting the NSS Techo cake together during the Orphanage 2023 visit',
        caption: 'Orphanage 2023',
      },
      {
        id: 'orp23-2',
        src: '/assets/aistudio/image_3a18e5fc.png',
        alt: 'Custom NSS Techo MSU Baroda cake prepared for the Orphanage 2023 visit',
        caption: 'Orphanage 2023',
      },
      {
        id: 'orp23-3',
        src: '/assets/aistudio/image_35861986.png',
        alt: 'Children and volunteers playing outdoor games during Orphanage 2023',
        caption: 'Orphanage 2023',
      },
    ],
  },
  {
    id: 'technotion-2-0',
    title: 'Technotion 2.0',
    year: null,
    date: null,
    category: 'Youth & Discussion',
    coverOverlayText: 'Technotion 2.0',
    description:
      'Interactive semi-finals and student group discussion rounds conducted as part of Technotion 2.0.',
    coverImage: '/assets/aistudio/image_70d7b1d6.png',
    coverAlt: 'Organizers and participants standing in front of the Technotion 2.0 board',
    photos: [
      {
        id: 'tech2-1',
        src: '/assets/aistudio/image_70d7b1d6.png',
        alt: 'Organizers and participants standing in front of the Technotion 2.0 board',
        caption: 'Technotion 2.0',
      },
      {
        id: 'tech2-2',
        src: '/assets/aistudio/image_4883ecda.png',
        alt: 'Students engaged in a group discussion round during Technotion 2.0 semi-finals',
        caption: 'Technotion 2.0 – Semi-Finals',
      },
      {
        id: 'tech2-3',
        src: '/assets/aistudio/image_f4df82ea.png',
        alt: 'Interactive student discussion session at Technotion 2.0',
        caption: 'Technotion 2.0 – Semi-Finals',
      },
    ],
  },
  {
    id: 'sankul-visit',
    title: 'Sankul Visit',
    year: null,
    date: null,
    category: 'Community Outreach',
    coverOverlayText: 'Sankul Visit',
    description:
      'An outreach visit to Sankul by Team NSS Techo featuring volunteer interaction, team coordination, and joyful outdoor games with the children.',
    coverImage: '/assets/aistudio/image_8bc864c8.png',
    coverAlt: 'Team NSS Techo volunteers and children playing outdoor ball games during the Sankul Visit',
    photos: [
      {
        id: 'skv-1',
        src: '/assets/aistudio/image_8bc864c8.png',
        alt: 'Team NSS Techo volunteers and children playing outdoor ball games during the Sankul Visit',
        caption: 'Sankul Visit',
      },
      {
        id: 'skv-2',
        src: '/assets/aistudio/image_d960eb46.png',
        alt: 'Team NSS Techo volunteers in a meeting during the Sankul Visit',
        caption: 'Sankul Visit',
      },
      {
        id: 'skv-3',
        src: '/assets/aistudio/image_346465af.png',
        alt: 'Volunteers playing outdoor games with children at Sankul',
        caption: 'Sankul Visit',
      },
    ],
  },
  {
    id: 'joy-of-giving',
    title: 'Joy of Giving',
    year: null,
    date: null,
    category: 'Community Outreach',
    coverOverlayText: 'Joy of Giving',
    description:
      'A clothing and essentials donation drive by NSS Techo volunteers, sharing warmth and smiles with children and local families.',
    coverImage: '/assets/aistudio/image_c35a9c89.png',
    coverAlt: 'NSS Techo volunteers distributing clothes to children during Joy of Giving',
    photos: [
      {
        id: 'jog-1',
        src: '/assets/aistudio/image_c35a9c89.png',
        alt: 'NSS Techo volunteers distributing clothes to children during Joy of Giving',
        caption: 'Joy of Giving',
      },
      {
        id: 'jog-2',
        src: '/assets/aistudio/image_a9c60e86.png',
        alt: 'Volunteers sharing warm clothing and a toy with a child and mother',
        caption: 'Joy of Giving',
      },
      {
        id: 'jog-3',
        src: '/assets/aistudio/image_dbc4b16c.png',
        alt: 'Volunteers handing folded clothes to children during the donation drive',
        caption: 'Joy of Giving',
      },
    ],
  },
  {
    id: 'meditation-week',
    title: 'Meditation Week',
    year: null,
    date: null,
    location: 'PM SHRI Kendriya Vidyalaya No.1 Harni Road, Baroda',
    category: 'Health & Wellness',
    coverOverlayText: 'Meditation Week',
    description:
      'A guided morning meditation and mindfulness session conducted at PM SHRI Kendriya Vidyalaya No.1 Harni Road, Baroda, encouraging calm focus and well-being among students.',
    coverImage: '/assets/aistudio/image_af9d1335.png',
    coverAlt: 'Students seated outdoors for a guided meditation session at PM SHRI Kendriya Vidyalaya No.1 Harni Road, Baroda',
    photos: [
      {
        id: 'med-1',
        src: '/assets/aistudio/image_af9d1335.png',
        alt: 'Students seated outdoors for a guided meditation session at PM SHRI Kendriya Vidyalaya No.1 Harni Road, Baroda',
        caption: 'Meditation Week',
      },
      {
        id: 'med-2',
        src: '/assets/aistudio/image_cecf463d.png',
        alt: 'Students assembled during the morning Meditation Week session',
        caption: 'Meditation Week',
      },
    ],
  },
];

export interface TeamMember {
  id: string;
  name: string;
  designation: string;
  departmentPlaceholder: string;
  roleGroup: 'Programme Coordinator' | 'Programme Officer' | 'Student Coordinators' | 'Core Team';
  bio?: string;
  phone?: string;
  photoUrl: string | null;
  photoPosition?: 'top' | 'center';
  initials: string;
}

/**
 * Team Data.
 * Official Programme Coordinator, Programme Officer, and Student Coordinators added.
 */
export const TEAM_DATA: TeamMember[] = [
  {
    id: 'prog-coord-1',
    name: 'Prof. Sunita Nambiyar',
    designation: 'NSS Programme Coordinator',
    departmentPlaceholder: 'Dean, Faculty of Social Work · MSU Baroda',
    roleGroup: 'Programme Coordinator',
    photoUrl: '/assets/aistudio/WhatsApp_Image_2026-12-27_at_11.43.38_AM_19a5d342.jpeg',
    photoPosition: 'center',
    initials: 'SN',
  },
  {
    id: 'prog-officer-1',
    name: 'Dr. Arvind Mohite',
    designation: 'NSS Programme Officer',
    departmentPlaceholder: 'Associate Professor, Mechanical Engg. Dept. · MSU Baroda',
    roleGroup: 'Programme Officer',
    photoUrl: '/assets/aistudio/WhatsApp_Image_2026-12-27_at_11.42.06_AM_49db5055.jpeg',
    initials: 'AM',
  },
  {
    id: 'student-coord-1',
    name: 'Aum Thaker',
    designation: 'Student Coordinator',
    departmentPlaceholder: 'Faculty of Technology & Engineering · MSU Baroda',
    roleGroup: 'Student Coordinators',
    phone: '76000 39510',
    photoUrl: '/assets/aistudio/aum_thakerphoto_75c74d6e.png',
    initials: 'AT',
  },
  {
    id: 'student-coord-2',
    name: 'Dhruvi Mistry',
    designation: 'Student Coordinator',
    departmentPlaceholder: 'Faculty of Technology & Engineering · MSU Baroda',
    roleGroup: 'Student Coordinators',
    phone: '91060 25868',
    photoUrl: '/assets/aistudio/WhatsApp_Image_2026-12-27_at_12.28.26_PM_388ec7f9.jpeg',
    initials: 'DM',
  },
  {
    id: 'core-team-1',
    name: 'Nishtha Barot',
    designation: 'Volunteering Team Head',
    departmentPlaceholder: 'Faculty of Technology & Engineering · MSU Baroda',
    roleGroup: 'Core Team',
    photoUrl: '/assets/aistudio/nishthaphoto_339235bb.png',
    photoPosition: 'center',
    initials: 'NB',
  },
  {
    id: 'core-team-2',
    name: 'Jay Ajmeri',
    designation: 'Design Head',
    departmentPlaceholder: 'Faculty of Technology & Engineering · MSU Baroda',
    roleGroup: 'Core Team',
    photoUrl: '/assets/aistudio/jay_ajmeri_pjoto_36010e59.png',
    photoPosition: 'center',
    initials: 'JA',
  },
  {
    id: 'core-team-3',
    name: 'Prem Limbole',
    designation: 'Social Media Head',
    departmentPlaceholder: 'Faculty of Technology & Engineering · MSU Baroda',
    roleGroup: 'Core Team',
    photoUrl: '/assets/aistudio/image_37db5af0.png',
    photoPosition: 'center',
    initials: 'PL',
  },
  {
    id: 'core-team-4',
    name: 'Kavy Talati',
    designation: 'Finance Head',
    departmentPlaceholder: 'Faculty of Technology & Engineering · MSU Baroda',
    roleGroup: 'Core Team',
    photoUrl: '/assets/aistudio/PhotoRoom-20261229_182139_9fe3d8c7.png',
    photoPosition: 'top',
    initials: 'KT',
  },
  {
    id: 'core-team-5',
    name: 'Sanjitsingh Kalotia',
    designation: 'Letters and Permission Head',
    departmentPlaceholder: 'Faculty of Technology & Engineering · MSU Baroda',
    roleGroup: 'Core Team',
    photoUrl: '/assets/aistudio/image_3bfc29dd.png',
    photoPosition: 'center',
    initials: 'SK',
  },
];

export const VOLUNTEER_GROUPS: Array<{ title: string; members: string[] }> = [
  {
    title: '3rd Year',
    members: [
      'Bhargav',
      'Dipak',
      'Shreya',
      'Jarued',
      'Dhruvi',
      'Shrey',
      'Diya',
      'Mahi Shah',
      'Nikunj Shroff',
      'Parth Marathe',
      'Mittal Pawar',
      'Rudra Ravani',
      'Yash Prajapati',
    ],
  },
  {
    title: '2nd Year',
    members: [
      'Vansh',
      'Prem',
      'Sangit',
      'Kavy',
      'Krunalsinh',
      'Nishtha',
      'Jay',
      'Aum',
      'Bhavik',
      'Bhaumik',
      'Binit',
      'Aarya',
      'Hetvi',
      'Utkarsh',
      'Niharika',
      'Dev',
      'Shreya Singh',
      'Mohit Verma',
      'Devam Shah',
      'Sumit Sarkar',
      'Aditya Rachit',
      'Priyanshi Gelani',
      'Himakshi Punjabi',
      'Jinit Pandya',
      'Chris Roman',
      'Pratishtha Anand',
      'Atharv Bharmakar',
      'Ayush Contractor',
      'Jayrajsinh Jadeja',
    ],
  },
  {
    title: '1st Year',
    members: [
      'Hela Vora',
      'Hiteshi',
      'Sevak Dhruval',
      'Thakor Sujalbhai Sanjaybhai',
      'Nisha Bhochiya',
      'Vishwajeet Singh Ahluwalia',
      'Nakum Pinkit Nirajbhai',
      'Kreesha Desai',
      'Vishwa Dineshkumar Gokani',
      'Aashirwad Bhakta',
      'Gagal Suresh Valji',
      'Dharmik Tadha',
      'Kaushik Pandya',
      'Rudra Rana G',
      'Smit Nandaniya',
      'Shlok Maheshbhai Vastekar',
      'Tanmay Prasad',
      'Keval Vaghela',
      'Shubham Rakesh Shah',
      'Harsh Joshi',
      'Dharmik Punekar',
      'Modhwadiya Hitesh Hardas',
      'Vipra Desai',
      'Riddhi Umaraniya',
      'Dipaliben Mineshbhai Vasava',
      'Harshil Mitesh Kumar Mochi',
      'Nakum Darshit',
      'Sheladiya Keyur Sureshbhai',
      'Vansh Dashrathbhai Patel',
      'Jigar Sureshbhai Mojidra',
      'Parth Parmar',
      'Angel P. Rana',
      'Jaineel Shah',
      'Bhargavesh Vipinbhai Mulherkar',
      'Ujjaval Balvantbhai Chaudh...',
      'Katakpara Rudra',
      'Patel Maan',
      'Mahi Soni',
      'Ankit Nakum',
      'Shivam Sariya',
      'Divya Shah',
      'Dodiya Narendra Janakbhai',
      'Yesha Gandhi',
      'Shreyas Gohil',
      'Jaymin Panchal',
      'Hiranmayi',
      'Rohanbhai',
      'Sujal Parekh',
      'Dhruvin Shyara',
      'Hemaliben Padhiyar',
      'Aman Patel',
      'Svapnil Makwana',
      'Aaditya Pandey',
      'Ved Patel',
      'Sanvi Patel',
      'Akshita Bordar',
      'Manish Singh',
      'Malek Allarakha',
      'Heli Padhariya',
      'Rajiv Solanki',
      'Prattham Panchal',
      'Kirtan Limbachiya',
      'Het Zaveri',
      'Veena Kumari',
      'Manthan Thorat',
      'Mahek Bhatt',
      'Harshita Jhavar',
    ],
  },
];

export const CONTACT_INFO = {
  officePlaceholder:
    'Faculty of Technology and Engineering, The Maharaja Sayajirao University of Baroda, Kalabhavan Campus, Vadodara, Gujarat – 390001',
  emailPlaceholder: 'nsstecho@msubaroda.ac.in',
  coordinatorContacts: [
    { name: 'Aum Thaker', role: 'Student Coordinator', phone: '76000 39510' },
    { name: 'Dhruvi Mistry', role: 'Student Coordinator', phone: '91060 25868' },
  ],
  socialLinks: [
    {
      label: 'Instagram',
      handle: '@nsstecho',
      href: 'https://www.instagram.com/nsstecho/',
    },
    {
      label: 'YouTube',
      handle: '@NSSTecho',
      href: 'https://www.youtube.com/@NSSTecho',
    },
  ],
};
