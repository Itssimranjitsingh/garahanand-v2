export type TeamMember = {
  name: string;
  role?: string;
  zone?: string;
  phone?: string;
  summary?: string;
  bio?: string[];
  image?: string;
  imagePosition?: string;
};

export const TEAM_MEMBERS = [
  {
    name: 'Jathedar Simranjeet Singh',
    role: 'Guiding light',
    zone: 'USA zone',
    phone: '+1 909 760 9765',
    summary: 'Guiding GarhAnand through Gurbani writing, tradition, and seva.',
    bio: [
      'Jathedar Simranjeet Singh guides GarhAnand with a deep commitment to Gurbani writing, Larivaar learning, and the preservation of Sikh manuscript traditions.',
      'His seva continues to inspire the sangat, teachers, and likharis connected with the organization.',
    ],
    image: '/assets/others/jathedar-simranjeet-singh.jpeg',
    imagePosition: 'top',
  },
  {
    name: 'Nitjap Kaur',
    role: 'Founding member',
    zone: 'Chandigarh zone',
    summary:
      'Founding member supporting camps, universities, and the Akharkari mission.',
    bio: [
      'Nitjap Kaur is from Jalandhar. She has completed her MBA and currently works in the corporate sector.',
      'Associated with the organization and its likharis since 2016, she is a founding member who has witnessed GarhAnand’s journey and growth under Maharaj’s blessings.',
      'She believes Akharkari, the writing of Gurbani, is a divine art that happens only through Maharaj’s kirpa and grace. For her, Maharaj guides the sevadar by holding their hand and making them write.',
      'Her role has remained seva-driven, from volunteering at camps in gurdwaras and universities to contributing to the organization’s wider vision and mission.',
    ],
  },
  {
    name: 'Inderjeet Singh',
    role: 'Volunteer sevadar',
    zone: 'Europe zone',
    summary:
      'Medical doctor in Germany and dedicated GarhAnand volunteer since 2021.',
    bio: [
      'Dr. Inderjeet Singh is a medical doctor currently residing in Germany, where he is advancing his career in Internal Medicine with a focused specialization in Cardiology.',
      'Since 2021, he has been a dedicated member of GarhAnand, volunteering his time and energy in support of the organization’s mission and activities.',
    ],
    image: '/assets/others/inderjeet-singh.jpg',
    imagePosition: 'top',
  },
  {
    name: 'Kamaldeep Singh',
    role: 'Akharkari teacher and technical sevadar',
    zone: 'Bhopal and Delhi zone',
    phone: '+91 70005 09387',
    summary:
      'Data analyst teaching Akharkari and supporting GarhAnand’s technical seva since 2021.',
    bio: [
      'Kamaldeep Singh is from Itarsi, Madhya Pradesh, and works as a data analyst at Bank of America.',
      'He has been a dedicated member of GarhAnand since 2021 and has 4–5 years of experience teaching Akharkari.',
      'He also volunteers for the organization’s technical needs, helping strengthen the seva behind its mission.',
    ],
    image: '/assets/others/kamaldeep-singh.jpg',
    imagePosition: 'top',
  },
  {
    name: 'Jashanpreet Singh',
    zone: 'Punjab zone',
    phone: '+91 94646 01570',
    image: '/assets/others/jashanpreet-singh.jpg',
    imagePosition: 'top',
  },
  {
    name: 'Prabhpreet Singh',
    zone: 'Canada zone',
  },
  {
    name: 'Jasraj Singh',
    zone: 'Canada zone',
  },
  {
    name: 'Amrit Kaur',
    zone: 'Online',
  },
  {
    name: 'Tegh Singh',
    zone: 'Online',
  },
  {
    name: 'Divya Kalwani',
    role: 'Social media seva',
    summary:
      'Commerce graduate managing GarhAnand social media seva since 2024.',
    bio: [
      'Divya Kalwani was born and raised in Mumbai. She is a commerce graduate and currently helps manage her family business alongside her father.',
      'Since 2024, she has supported GarhAnand by managing the organization’s social media presence, helping share its seva, updates, and mission with the wider sangat.',
    ],
  },
] satisfies TeamMember[];
