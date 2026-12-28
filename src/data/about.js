// Portrait on the ID card, 4:5. To change it, save a new picture in src/assets/ and import it here.
import photo from '../assets/utkarsh-portrait.webp'

export const about = {
  photo,
  photoAlt: 'Utkarsh Raj in a black suit, white shirt and glasses at the Asian University Presidents Forum 2026',
  lead: "I'm a third-year Computer Science student exploring software development, building my technical skills and working towards becoming a capable software engineer.",
  paragraphs: [
    'I study B.Tech Computer Science Engineering at VIT Vellore. The degree gives me the theory. Projects are where I find out whether I have understood it.',
    'I like problems that take some working out, from data structures and algorithms to the everyday decisions behind a web app. Next, I want to work on software that people rely on, alongside engineers I can learn from.',
  ],
  statement: 'Learning by building. Growing through challenges. Creating things that matter.',
  facts: [
    { label: 'University', value: 'Vellore Institute of Technology, Vellore' },
    { label: 'Degree', value: 'B.Tech in Computer Science and Engineering (Core)' },
    { label: 'Graduation', value: '2028' },
    { label: 'Current status', value: 'Third year' },
  ],
  developing: [
    'Software development',
    'Data structures and algorithms',
    'Competitive programming',
    'Web development',
    'Cloud computing',
    'Artificial intelligence',
  ],
}
