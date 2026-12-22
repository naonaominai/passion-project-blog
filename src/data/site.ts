export const site = {
  title: 'Passion Project',
  author: 'Naomi',
  tagline: 'Research, experiments and iterations from my Passion Project at Devine.',
};

// Key dates. Edit freely.
export const phases = [
  { id: 'explore', label: 'Exploration', start: '2026-11-01', end: '2027-01-07', note: 'Finding the topic & research question' },
  { id: 'passion', label: 'Passion Project', start: '2027-01-08', end: '2027-02-08', note: 'Making, testing, iterating' },
];

export const milestones = [
  { date: '2026-12-10', title: 'Pitch day', note: 'Pitch what I will work on. Reflect afterwards and discuss with coach.' },
  { date: '2027-01-08', title: 'Passion Project starts', note: 'Week of 8 January.' },
  { date: '2027-02-01', title: 'Final presentation rehearsal', note: 'Week before: present as for the external jury.' },
  { date: '2027-02-08', title: 'External jury', note: 'Week of 8 February. Submit presentation, source files, final core project statement & process report.' },
];

// Deliverables from the brief
export const deliverables = [
  'Blog (kept up to date)',
  'Core project statement — before the pitch',
  'Core project statement — final',
  'Process reports 1–4 (coordinated with coach)',
  'Final presentation + source files',
  'Process report final',
  'Rookies 2027 submission (and D&AD if applicable)',
];

// Five broad categories, each with its own tag colour (text colour + soft background).
export const categories = [
  { id: 'research', label: 'Research', hint: 'reading, interviews, visits', color: '#1f73c4', bg: '#e3f0fc' },
  { id: 'ideation', label: 'Ideas & style', hint: 'brainstorms, moodboards, concepts', color: '#8a3fd1', bg: '#f1e7fc' },
  { id: 'making', label: 'Making', hint: 'experiments, iterations', color: '#d35a12', bg: '#fdeadc' },
  { id: 'feedback', label: 'Feedback & testing', hint: 'feedback, user tests', color: '#0f8a70', bg: '#dcf5ee' },
  { id: 'planning', label: 'Planning & reflection', hint: 'method, pitches, reflections', color: '#b0256a', bg: '#fde4f0' },
] as const;

export const outcomes = [
  { code: 'OLR01-I-1', text: 'Devises and substantiates a distinctive concept based on data and problem analysis from a briefing' },
  { code: 'OLR02-I-1', text: 'Applies an appropriate work or research methodology in the different phases of a project to move from creative concept to a working end result' },
  { code: 'OLR03-I-1', text: 'Explores various technologies to achieve a functional and visual result' },
  { code: 'OLR03-I-2', text: 'Explores and iterates to develop a unique visual language' },
  { code: 'OLR03-I-3', text: 'Reaches an implementable design through a creative and iterative process' },
  { code: 'OLR04-I-1', text: 'Experiments with new technologies and applications for digital interaction' },
  { code: 'OLR05-I-1', text: 'Adopts an investigative attitude during an iterative process' },
  { code: 'OLR05-I-2', text: 'Purposefully uses techniques and methods to create a user experience tailored to the user' },
  { code: 'OLR06-I-1', text: 'Applies various techniques to communicate a project, or part of it, both internally and externally' },
  { code: 'OLR07-I-1', text: 'Keeps up to speed with the international field (society, trends, technology) and incorporates it into a personal development plan.' },
  { code: 'OLR07-I-2', text: 'Questions existing methods / workflows / knowledge and explores alternatives' },
  { code: 'OLR10-I-1', text: 'Has a critical and investigative attitude towards own creations' },
] as const;

export const category = (id: string) => categories.find((c) => c.id === id)!;
export const categoryLabel = (id: string) => category(id)?.label ?? id;
// Inline style that gives a .pill.cat its category colours
export const catStyle = (id: string) => { const c = category(id); return c ? `--c:${c.color};--c-bg:${c.bg}` : ''; };

export const url = (path: string) => import.meta.env.BASE_URL.replace(/\/$/, '') + path;
