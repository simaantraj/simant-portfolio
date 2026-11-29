// Edit this file to change identity, contact and preferences.
// An empty string means the related link/section is not rendered.
export const site = {
  websiteUrl: '', // e.g. 'https://simantraj.netlify.app' (enables canonical + og:url)
  identity: {
    fullName: 'Simant Raj',
    displayName: 'SIMANT',
    profession: 'Software Developer',
    roleLine2: 'Java · Python · Web · MySQL',
    location: 'Kolkata, West Bengal, India',
    availability: '', // e.g. 'Open to internships and collabs' (hidden while empty)
    headline: ['Code that ships.', 'Systems that last.'],
    intro:
      'B.Tech CSE student who builds real software. I recently digitized a mine inspection workflow at BCCL with a Java and MySQL backend, and I keep learning by building.',
    portrait: 'assets/portrait.webp',
    portraitAlt: 'Portrait of Simant Raj',
    resume: '' // put a PDF in public/docs/ and set e.g. 'docs/resume.pdf'
  },
  contact: {
    email: 'simaantraj@gmail.com',
    linkedin: 'https://www.linkedin.com/in/simant-raj/',
    github: 'https://github.com/simaantraj',
    youtube: '', instagram: '', facebook: '', x: '', booking: '', mentorship: ''
  },
  appearance: { theme: 'dark', accent: '#e5323e' },
  preferences: { autoSwarmOnFirstVisit: true, swarmFinaleDelayMs: 0 },
  copyrightHolder: 'Simant Raj',
  visitorCounter: { enabled: false, api: 'https://abacus.jasoncameron.dev', namespace: 'simant-portfolio', key: 'visits', refreshMs: 15000 },
  seo: { description: 'Portfolio of Simant Raj, B.Tech CSE student and software developer from Kolkata. Java, Python, MySQL and web projects.', ogImage: 'assets/portrait.webp' },
  storageKey: 'sr-portfolio'
};
