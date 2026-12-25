import aupf from '../assets/aupf-2026.webp'

// Newest first. Values left as '' show an "Add ..." note.
// Items with placeholder: true are hidden when showPlaceholders is false in site.js.

export const experience = [
  {
    organisation: 'The WhiteHats Club',
    place: 'VIT Vellore',
    role: 'Board Member / Co-Secretary',
    kind: 'Student leadership',
    duration: 'Present', // e.g. 'July 2026 to present'
    responsibilities: [
      'Help organise CTFs, hackathons and coding sessions for a club of more than 100 members.',
      'Support the logistics that keep club events running.',
    ],
    accomplishments: [], // only things you can back up, e.g. 'Organised ... for ... participants'
  },
  {
    organisation: 'Asian University Presidents Forum 2026',
    place: 'VIT Vellore',
    role: 'Guest Care Volunteer',
    kind: 'Volunteering',
    duration: 'December 2026',
    photo: aupf,
    photoAlt: 'Utkarsh Raj standing in front of the AUPF 2026 display wall',
    responsibilities: [],
    accomplishments: [],
  },
  {
    // Fill this in when you have one, then delete "placeholder: true" to show it.
    placeholder: true,
    organisation: 'Internship or work experience',
    place: '',
    role: 'Add this when you have it',
    kind: 'Work',
    duration: '',
    responsibilities: [],
    accomplishments: [],
  },
]
