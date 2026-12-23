import { workExperience } from './workExperience';

export const SITE_EMAIL = 'aurick.anwar@gmail.com';

export const SITE_SOCIAL = [
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/aurick-anwar',
    icon: '/Linkedin.png',
    // The file has wide transparent padding; scale to match the other icons.
    iconScale: 1.7,
  },
  {
    label: 'GitHub',
    href: 'https://github.com/007Aurick',
    icon: '/Github.png',
  },
  {
    label: 'X',
    href: 'https://x.com/007Aurick',
    icon: '/twitter.png',
  },
];

export const SITE_ABOUT = {
  name: 'Aurick Anwar',
  school: 'Engineering @McMaster University',
  schoolHref: 'https://www.mcmaster.ca/',
  location: 'Toronto, Ontario',
  blurb: 'I build ML, robotics and computer vision pipelines.',
};

const WORK_DATES = {
  'magic-hour-ai': 'Sep 2026 – Present',
  hermesai: 'May 2026 – Aug 2026',
  'mcmaster-mars-rover': 'Sep 2026 – Present',
  'McMaster Drone': 'Jun 2026 – Present',
};

export const SITE_WORK = workExperience.map((entry) => ({
  ...entry,
  datesCompact: WORK_DATES[entry.id] ?? entry.dates,
}));

export const RESUME_PDF = '/resume-AurickAnwar.pdf';
