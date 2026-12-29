// Source of truth for the CV app — mirrors public/assets/CV-Ibnu-Farrel-Athaillah-Firdaus.pdf.
export interface CvEntry {
  org: string;
  date: string;
  role?: string;
  bullets: string[];
}

export const cvData = {
  name: 'IBNU FARREL ATHAILLAH FIRDAUS',
  contact: ['+62 813-8461-9711', 'ibnufirdaus2030@gmail.com', 'Tangerang Selatan, Indonesia'],
  links: ['linkedin.com/in/ibnufarrel', 'farrewl.vercel.app'],
  summary:
    'Second-year Informatics undergraduate at Universitas Diponegoro with hands-on experience in web development, embedded IoT/robotics, and Linux/Windows system troubleshooting. Informatics Lab Teaching Assistant with strong teamwork across engineering projects and campus events. Seeking an IT internship to build reliable systems and solve practical technical problems.',
  education: [
    {
      org: 'Universitas Diponegoro - Semarang, Indonesia',
      date: 'Aug 2025 - Aug 2029 (Expected)',
      role: 'Bachelor of Informatics, 3.88/4.00',
      bullets: [
        'Relevant Coursework: Data Structures, Algorithms & Programming, Database Systems, Operating Systems, Software Engineering, Computer Organization & Architecture, Internet of Things (IoT), Discrete Structures',
        'Highlights: Semifinalist, STACK 2026 (GDGoC ITB); Completed Arm Semiconductor Training (ITS Surabaya, Oct 2026)',
      ],
    },
  ] as CvEntry[],
  work: [
    {
      org: 'Universitas Diponegoro - Semarang, Indonesia',
      date: 'Aug 2026 - Dec 2026',
      role: 'Lab Teaching Assistant, Basic Systems',
      bullets: [
        'Guided undergraduate Informatics students through weekly Basic Systems laboratory sessions, troubleshooting technical issues in real time.',
        'Prepared lab materials, reviewed student submissions, and collaborated with the teaching team on grading rubrics and evaluations.',
        'Communicated core systems concepts clearly to help students resolve conceptual and practical questions during assigned sessions.',
      ],
    },
  ] as CvEntry[],
  organisation: [
    {
      org: 'Undip Robotics Development Center (URDC) - Semarang',
      date: 'Dec 2025 - Present',
      role: 'Programming Team Member - Aterkia ASV',
      bullets: [
        'Develop navigation, control, and computer vision pipelines in Python and Rust for the Aterkia Autonomous Surface Vehicle (ASV) using OpenCV, YOLO, ONNX, and Pixhawk 6C (pymavlink).',
        'Validate autonomy logic and yaw/actuation stability through Gazebo and PX4 SITL simulations prior to field testing.',
        'Mentor navigation sub-team members, supervise the computer vision sub-team, and troubleshoot hardware-software integration across divisions.',
      ],
    },
    {
      org: 'ANFORCOM Universitas Diponegoro - Semarang, Indonesia',
      date: 'Present',
      role: 'Event Division Staff',
      bullets: [
        'Planned and executed event rundowns in coordination with cross-functional divisions to ensure smooth on-site operations.',
        'Supported technical readiness and real-time troubleshooting for event sessions and participant workflows.',
      ],
    },
    {
      org: 'I-GATE (Informatics Gathering), Universitas Diponegoro',
      date: 'Present',
      role: 'Ticketing Division Staff',
      bullets: [
        'Managed participant ticket distribution, registration data validation, and check-in workflows for the event.',
        'Assisted attendees in resolving ticketing inquiries and coordinated attendance tracking with the event committee.',
      ],
    },
    {
      org: 'UKM Taekwondo Universitas Diponegoro - Semarang',
      date: 'Feb 2025 - Present',
      role: 'Creative Economy (Ekotif) & Sponsorship Staff',
      bullets: [
        'Manage outreach and coordination with prospective sponsors to support training sessions and competition needs.',
        'Coordinate member apparel and merchandise pre-orders (uniforms, jackets, and jerseys), including vendor logistics and distribution.',
        'Assist in tracking organizational cash flow and budget records for operational activities.',
      ],
    },
    {
      org: 'Keluarga Mahasiswa Banten (KMB) - Tangerang Selatan',
      date: 'Dec 2025 - Mar 2026',
      role: 'Security Division Member - Roadshow KMB Tangerang Selatan',
      bullets: [
        'Coordinated field committee members during the roadshow to keep event execution aligned with the rundown.',
        'Recorded committee attendance and compliance reports while delivering post-event operational evaluations.',
      ],
    },
  ] as CvEntry[],
  awards: [
    { title: '2nd Place National — Prabu Taekwondo Challenge 6', date: '2023' },
    { title: '1st Place National — Taekwondo Danrem 052/WKR', date: '2023' },
    { title: 'Bronze Medal in Informatics, National Science Championship', date: '2024' },
    { title: 'Runner-Up Taekwondo, South Tangerang Mayor\'s Cup', date: '2024' },
    { title: '1st Place National — Prabu Taekwondo Challenge 8', date: '2025' },
    { title: 'Silver Medal in Informatics, Prestasi Maju Indonesia', date: '2025' },
  ],
  webinars: [
    { title: 'LKMM-PD Informatics Undip Program 2025', date: '2025' },
    { title: 'GORe FSM Undip 2025', date: '2025' },
  ],
};
