import { Atom, Binary, Blocks, Braces, Calculator, Camera, Cloud, CloudCog, CodeXml, Coffee, Cpu, Database, DatabaseZap, FileCode2, FlaskConical, Flame, GitBranch, Hash, Microchip, Network, Paintbrush, PersonStanding, Route, Server, Share2, SquareTerminal, Table2, Terminal } from 'lucide-react'
import { GitHubIcon } from '../components/BrandIcons'

// Keep only what you can talk about in an interview.
// "note" says what the technology is for. It is not a proficiency claim.
// Optional: add level: 'Proficient', 'Working knowledge' or 'Currently learning' to show it under the name.

export const skillGroups = [
  {
    id: 'languages',
    name: 'Programming languages',
    skills: [
      { name: 'C', icon: Hash, note: 'Low-level language, close to memory and the machine.' },
      { name: 'C++', icon: Binary, note: 'Compiled language, widely used for algorithms and competitive programming.' },
      { name: 'Java', icon: Coffee, note: 'Object-oriented language that runs on almost any system.' },
      { name: 'Python', icon: Terminal, note: 'General-purpose language for scripting, back ends and data work.' },
      { name: 'JavaScript', icon: Braces, note: 'The language of the browser, and the base for React.' },
      { name: 'SQL', icon: Table2, note: 'Asking a relational database for exactly what you need.' },
    ],
  },
  {
    id: 'ml',
    name: 'Machine learning and computer vision',
    skills: [
      { name: 'PyTorch', icon: Flame, note: 'Building and training neural networks.' },
      { name: 'OpenCV', icon: Camera, note: 'Reading and processing images and video.' },
      { name: 'MediaPipe', icon: PersonStanding, note: 'Finding body joints in a camera feed.' },
      { name: 'ONNX', icon: Share2, note: 'A common format for running trained models elsewhere.' },
      { name: 'NumPy', icon: Calculator, note: 'Fast arrays and numerical work in Python.' },
    ],
  },
  {
    id: 'frontend',
    name: 'Frontend development',
    skills: [
      { name: 'HTML', icon: CodeXml, note: 'Structure and meaning for every page.' },
      { name: 'CSS', icon: Paintbrush, note: 'Layout, type and motion across screen sizes.' },
      { name: 'React.js', icon: Atom, note: 'Component-based interfaces. This site is built with it.' },
    ],
  },
  {
    id: 'backend',
    name: 'Backend and databases',
    skills: [
      { name: 'Node.js', icon: Server, note: 'JavaScript on the server.' },
      { name: 'Flask', icon: FlaskConical, note: 'A small Python framework for web apps.' },
      { name: 'MySQL', icon: Database, note: 'Relational database, including triggers and stored procedures.' },
      { name: 'SQLite', icon: DatabaseZap, note: 'A full database in a single file.' },
    ],
  },
  {
    id: 'tools',
    name: 'Tools and technologies',
    skills: [
      { name: 'Git', icon: GitBranch, note: 'Version control: branches, history and safe experiments.' },
      { name: 'GitHub', icon: GitHubIcon, note: 'Hosting, reviewing and sharing code.' },
      { name: 'VS Code', icon: SquareTerminal, note: 'Editor for writing and debugging code.' },
      { name: 'AWS', icon: Cloud, note: 'Cloud platform for hosting, storage and compute.' },
      { name: 'Raspberry Pi', icon: Microchip, note: 'Small computer for sensors and hardware projects.' },
    ],
  },
  {
    id: 'fundamentals',
    name: 'Computer science fundamentals',
    skills: [
      { name: 'Data Structures and Algorithms', icon: Blocks, note: 'Choosing the right structure, and knowing what it costs.' },
      { name: 'Design and Analysis of Algorithms', icon: Route, note: 'Designing an algorithm and working out how it scales.' },
      { name: 'Object-Oriented Programming', icon: FileCode2, note: 'Modelling a problem as objects with clear responsibilities.' },
      { name: 'Database Management Systems', icon: Database, note: 'Relational design, SQL and transactions.' },
      { name: 'Operating Systems', icon: Cpu, note: 'Processes, memory and scheduling.' },
      { name: 'Computer Networks', icon: Network, note: 'Protocols, routing and how machines talk.' },
      { name: 'Cloud Architecture', icon: CloudCog, note: 'Fitting cloud services together into one system.' },
    ],
  },
]
