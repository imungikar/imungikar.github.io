export const profile = {
  name: 'Ishan Mungikar',
  highlight: 'Ishan', 
  role: 'Computer Engineering and Statistics @ UPenn', 

  descriptor:
    'I am a student at Penn passionate about distributed systems, computer architecture, and the intersection of software and hardware.',

  email: 'mungikar@engineering.upenn.edu',

  // Social buttons in the hero. Remove any you don't want.
  socials: [
    { label: 'GitHub', href: 'https://github.com/imungikar', icon: 'github' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/ishan-mungikar', icon: 'linkedin' },
    // { label: 'Resume', href: '/Ishan_Mungikar_Resume.pdf', icon: 'resume' }, // hidden for now
  ],

  infoBoxes: [
    {
      label: 'Present',
      live: true,
      badge: '2026',
      value: 'Adobe',
      subValue: 'Software Engineering, Distributed Systems',
      logo: '/logos/adobe.png',
    },
    {
      label: 'Education',
      live: false,
      badge: "[’28]",
      value: 'University of Pennsylvania',
      subValue: 'BS in CompE, BS in Econ/Stats (M&T Program)',
      logo: '/logos/penn.png',
      logoSize: 34,
    },
  ],
}
