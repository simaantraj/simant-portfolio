// project: s = 'pub' | 'priv' | 'wip'
export const PROJECTS = [
  { cat: 'Career', s: 'pub', l: 'Public', t: 'Digital Mine Inspection', d: 'Full-stack mine inspection and safety management system built during my BCCL internship. 8 REST endpoints in Java on MySQL.', stack: ['Java', 'MySQL', 'REST', 'Git'], link: 'https://github.com/simaantraj/bccl-dgms-digital-mine-inspection-2' },
  { cat: 'Personal', s: 'priv', l: 'Private', t: 'Railway Train Management', d: 'Python system with a basic GUI to manage train schedules and passenger records, with validation against duplicate or invalid entries.', stack: ['Python', 'GUI'], link: null },
  { cat: 'Personal', s: 'priv', l: 'Private', t: 'Portfolio Website v1', d: 'First responsive portfolio showing projects, skills and contact details.', stack: ['HTML', 'CSS'], link: null }
];
export const GH_USER = 'simaantraj'; // auto-adds new public repos (fails silently)
export const TOOLS = ['C', 'C++', 'Java', 'Python', 'HTML', 'CSS', 'JavaScript', 'SQL', 'MySQL', 'MongoDB', 'Git', 'VS Code', 'IntelliJ IDEA'];
export const SKILL_GROUPS = [
  ['Languages', ['C', 'C++', 'Java', 'Python']],
  ['Concepts', ['OOPs', 'Data Structures']],
  ['Web', ['HTML', 'CSS', 'JavaScript']],
  ['Databases', ['SQL', 'MySQL', 'MongoDB']],
  ['Tools', ['Git', 'VS Code', 'IntelliJ IDEA']]
];
export const SOFT = ['Teamwork', 'Interpersonal skills', 'Communication and presentation', 'Listening and observation', 'Time management', 'Multitasking'];
export const STATS = [
  ['8', 'REST API endpoints built at BCCL'],
  ['5', 'Feature branches shipped on schedule'],
  ['100+', 'Hackathon teams, reached Round 2'],
  ['7.02', 'CGPA up to 6th semester']
];
export const ROLES = [
  { org: 'Bharat Coking Coal Limited (BCCL)', title: 'Software Development Intern', when: 'July 2026 to August 2026', tags: ['Java', 'MySQL', 'REST', 'Git', 'SDLC'], link: 'https://github.com/simaantraj/bccl-dgms-digital-mine-inspection-2',
    pts: ['Digitized the mine inspection workflow, cutting manual paperwork by an estimated 30%, with a full-stack Digital Mine Inspection and Safety Management System built along standard SDLC practices.', 'Built 8 RESTful API endpoints in Java connecting the frontend to a MySQL database for real-time checklist submission, hazard detection and safety analytics.', 'Delivered on schedule across 5 feature branches using Git and Agile-style iterative development in a team.'] },
  { org: 'RCC Institute of Information Technology', title: 'B.Tech, Computer Science and Engineering', when: '2023 to 2027', tags: ['MAKAUT', 'CGPA 7.02'], link: '',
    pts: ['MAKAUT affiliated. CGPA 7.02 up to the 6th semester.'] }
];
export const ACHIEVEMENTS = [
  ['Venture X, Round 2', 'E-Summit, IIT (ISM) Dhanbad, August 2026. Advanced among 100+ teams.'],
  ['Java Programming', 'NPTEL, 12-week course.'],
  ['Database Management System', 'NPTEL, 8-week course.'],
  ['GAME OF THRONES 2024', 'Inter-college national level sports tournament by RCCIIT. Participant.']
];
export const CP = [
  ['git checkout -b feature/checklist', 'Branch ready. Next action: build the endpoint.'],
  ['mvn test', 'Endpoints responding. Next action: connect the MySQL layer.'],
  ['SELECT * FROM hazards;', 'Hazard records returned. Next action: show them in analytics.'],
  ['git merge feature/analytics', 'Merged. Next action: ship on schedule.']
];
export const SKS = ['c', 'c++', 'java', 'python', 'html', 'css', 'javascript', 'sql', 'mysql', 'mongodb', 'git', 'rest', 'oops', 'data structures', 'sdlc', 'agile', 'intellij'];
// "Off the keyboard" photo section. Edit the text freely; set PERSONAL = null to hide the section.
export const PERSONAL = { img: 'assets/offduty.webp', alt: 'Simant Raj holding a walking stick on a bridge in the mountains', title: 'Off the keyboard', text: 'Away from the screen, this is where I reset.' };
