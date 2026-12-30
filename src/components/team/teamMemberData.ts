export type TeamMember = {
  name: string;
  role: string;
  summary: string;
  bio: string[];
  image?: string;
  imageFit?: 'cover' | 'contain';
  imagePosition?: string;
};

export const TEAM_MEMBERS = [
  {
    name: 'Jathedar Simranjeet Singh',
    role: 'Guiding light',
    summary: 'Guiding GarhAnand through Gurbani writing, tradition, and seva.',
    bio: [
      'Jathedar Simranjeet Singh guides GarhAnand with a deep commitment to Gurbani writing, Larivaar learning, and the preservation of Sikh manuscript traditions.',
      'His seva continues to inspire the sangat, teachers, and likharis connected with the organization.',
    ],
    image: '/assets/others/jathedar-simranjeet-singh.jpeg',
    imagePosition: 'top',
  },
  {
    name: 'Kamaldeep Singh',
    role: 'Technical sevadar',
    summary:
      'Data analyst supporting GarhAnand through technical seva since 2021.',
    bio: [
      'Kamaldeep Singh works in the corporate sector as a data analyst.',
      'He has been a dedicated member of GarhAnand since 2021, offering volunteer support for the organization’s technical needs and helping strengthen the seva behind its mission.',
    ],
    image: '/assets/main/kamaldeep.jpeg',
    imageFit: 'contain',
    imagePosition: 'top',
  },
  {
    name: 'Azad Kamboj',
    role: 'Camp coordination',
    summary:
      'Legal professional supporting camps, coordination, and technical seva.',
    bio: [
      'Azad Kamboj is from Chandigarh and holds degrees in commerce and law. He currently serves in the government sector as a legal assistant.',
      'Associated with GarhAnand since 2019, he has helped organize the last five camps and continues to volunteer across coordination, operations, and technical support for the organization.',
    ],
  },
  {
    name: 'Ishmeet Kaur',
    role: 'Sevadar',
    summary: 'Serving GarhAnand and its mission with steady dedication.',
    bio: [
      'Ishmeet Kaur serves with GarhAnand as part of the sangat supporting the organization’s ongoing mission.',
      'More details about her seva and journey will be added soon.',
    ],
  },
  {
    name: 'Inderjeet Singh',
    role: 'Volunteer sevadar',
    summary:
      'Medical doctor in Germany and dedicated GarhAnand volunteer since 2021.',
    bio: [
      'Dr. Inderjeet Singh is a medical doctor currently residing in Germany, where he is advancing his career in Internal Medicine with a focused specialization in Cardiology.',
      'Since 2021, he has been a dedicated member of GarhAnand, volunteering his time and energy in support of the organization’s mission and activities.',
    ],
  },
  {
    name: 'Nitjap Kaur',
    role: 'Founding member',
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
