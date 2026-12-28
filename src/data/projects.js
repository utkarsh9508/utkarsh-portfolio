import library from '../assets/project-library.webp'
import activity from '../assets/project-activity.webp'
import sheetguard from '../assets/project-sheetguard.webp'
import thermal from '../assets/project-thermal.webp'

// The first project gets the large featured layout. Mission numbers are added automatically.
// To add a project, copy this block to where you want it in the list:
//
// {
//   title: 'Project name',
//   image: library,                            // or import your own screenshot above
//   imageAlt: 'What the screenshot shows',
//   description: 'What it is, in a sentence or two.',
//   problem: 'The problem it solves.',
//   contribution: 'What you personally did.',
//   highlights: ['A technical point you can explain.'],
//   flow: ['Input', 'Step', 'Output'],     // how it works, in order
//   tech: ['React.js', 'Python'],
//   status: 'Oct – Nov 2026',              // dates, or 'In development'
//   github: 'https://github.com/you/repo', // '' if it isn't public
//   demo: '',                              // '' if there is no live version
// },
//
// highlights and flow appear when a visitor opens the project.
// Items with placeholder: true are hidden when showPlaceholders is false in site.js.

export const projects = [
  {
    title: 'Real-Time Human Activity Recognition',
    image: activity,
    imageAlt: 'Glowing stick figures performing a jumping jack, drawn from the synthetic motion data used to test the project',
    description: 'Turns a webcam feed into body joints, then sorts the movement into one of eight activities. A fitness coach counts squats and jumping jacks and gives live feedback on form.',
    problem: 'A single pose can belong to several actions, so the model has to learn how joints move together over time.',
    contribution: 'Solo project: the webcam pipeline, a graph neural network (ST-GCN), an adaptive graph version and a CNN-LSTM baseline to compare against.',
    highlights: [
      'MediaPipe turns each video frame into 33 body joints.',
      "ST-GCN treats those joints as a graph. The adaptive version also learns links that aren't bones.",
      'ONNX export prepares the model for lighter devices.',
    ],
    flow: ['Webcam', 'MediaPipe pose', 'ST-GCN', 'Activity', 'Fitness coach'],
    tech: ['Python', 'PyTorch', 'MediaPipe', 'OpenCV', 'ONNX'],
    status: 'Oct – Nov 2026',
    github: 'https://github.com/utkarsh9508/human-activity-recognition',
    demo: '',
  },
  {
    title: 'Library Management System',
    image: library,
    imageAlt: 'Dashboard of the library system with loans, overdue books, charts and the SQL behind the page',
    description: 'A role-based web app for issues, returns, reservations, fines and reports, where the MySQL database enforces the rules itself: 13 tables, 13 triggers and 2 stored procedures with row locking.',
    problem: 'Two librarians can hand out the same copy, or break a borrowing limit, when the rules live only in application code.',
    contribution: 'Solo project: database design, Flask web app and the report. All 94 automated checks pass in SQLite mode.',
    highlights: [
      "Issuing and returning run through stored procedures that lock rows, so two librarians can't hand out the last copy twice.",
      'Triggers create late fines and write every change to an audit log.',
      'Admins and librarians get different permissions, and the app never connects as root.',
    ],
    flow: ['Flask app', 'Stored procedure', 'Row lock and rule checks', 'Triggers', 'Fines and audit log'],
    tech: ['Python', 'Flask', 'MySQL', 'SQLite', 'HTML', 'CSS'],
    status: 'Oct – Nov 2026',
    github: 'https://github.com/utkarsh9508/LibraryManagementSystem',
    demo: '',
  },
  {
    title: 'SheetGuard',
    image: sheetguard,
    imageAlt: 'SheetGuard showing how spreadsheet cells depend on each other, with errors outlined in red',
    description: 'Treats a spreadsheet like source code. It runs formulas through a compiler pipeline, then explains the bugs it finds and suggests fixes.',
    problem: 'Wrong ranges, mixed units and circular references hide easily in spreadsheets and change the final numbers.',
    contribution: 'Built in a three-person team for Compiler Design Lab.',
    highlights: [
      'A lexer and parser turn each formula into a syntax tree.',
      'A dependency graph of the whole workbook exposes circular references.',
      'A type and unit checker catches mixed units before they reach a total.',
    ],
    flow: ['Formula', 'Lexer and parser', 'Dependency graph', 'Type checker', 'Explained fix'],
    tech: ['Python', 'JavaScript', 'Google Apps Script', 'NumPy'],
    status: 'Course project',
    github: 'https://github.com/harshvgolhani/Compiler-Design-Project',
    demo: '',
  },
  {
    title: 'Thermal Person Detection',
    image: thermal,
    imageAlt: 'Simulated heat image with two warm shapes outlined, processed with the project code',
    description: 'Reads a 32×24 thermal sensor (MLX90640), outlines warm shapes, counts them and estimates how far away each one is.',
    problem: 'An ordinary camera struggles to find people in the dark. A heat sensor does not need light.',
    contribution: 'Wrote the sensor, contour analysis and serial output code. It sends results over UART every two seconds.',
    highlights: [
      'Each 32×24 reading is enlarged to 320×240 and smoothed before detection.',
      'Contour analysis keeps shapes large enough to be a person.',
      'Distance is estimated from the height of each shape.',
    ],
    flow: ['Thermal sensor', 'Resize and smooth', 'Threshold', 'Contours', 'UART output'],
    tech: ['Python', 'OpenCV', 'NumPy', 'MLX90640', 'Raspberry Pi'],
    status: 'Sep 2026',
    github: 'https://github.com/utkarsh9508/thermal-person-detection',
    demo: '',
  },
]
