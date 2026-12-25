import heroPhoto from '../assets/utkarsh-hero.webp'

// Details used across the whole site.
// Leave a value as '' if you don't have it yet. The site shows an "Add ..." note,
// or hides the item completely when showPlaceholders is false.

export const site = {
  // Set to false before you share the site: every unfinished item disappears.
  showPlaceholders: false,

  project: 'The Doomsday Protocol',

  name: 'Utkarsh Raj',
  brand: 'Utkarsh.',
  designations: ['Computer Science Student', 'Developer', 'Problem Solver'],
  availability: 'Open to opportunities', // '' hides it

  headline: ['The world is changing.', 'So am I.'],
  // Cut-out photo in the hero (transparent background). Set to '' to remove it.
  heroPhoto,

  // Giant words the city spells out in lit windows. Short words (4 to 8 letters) look best.
  skylineWords: ['Utkarsh', 'Build', 'Solve', 'Learn', 'Create'],
  intro:
    'Building practical software solutions through engineering, experimentation and continuous learning.',

  email: 'utkarshsingh9449@gmail.com',
  github: 'https://github.com/utkarsh9508',
  linkedin: 'https://www.linkedin.com/in/utkarshsingh9508', // full link, e.g. 'https://www.linkedin.com/in/your-username'

  // A PDF in the public/ folder. Anyone can download it, so leave your phone number out.
  resume: 'Utkarsh_Raj_Resume.pdf',

  // Contact form address. Can also be set as VITE_FORM_ENDPOINT in .env
  formEndpoint: import.meta.env.VITE_FORM_ENDPOINT || 'https://formspree.io/f/xpprkadz',
}

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]
