/**
 * All portfolio content lives in this file.
 * Edit the text here and the page updates automatically — no need to touch
 * the layout or page components for routine content changes.
 */

export interface Experience {
  role: string;
  organization: string;
  period: string;
  location: string;
  highlights: string[];
  tags: string[];
}

export interface Project {
  name: string;
  year: string;
  description: string;
  tech: string[];
  repo: string;
}

export interface SkillGroup {
  title: string;
  skills: string[];
}

export const profile = {
  name: 'Yakshi Gandhi',
  initials: 'YG',
  headline:
    'Multi Media Programmer at Provincial Police Academy of OPP Orillia Headquarter — Ministry of the Solicitor General',
  location: 'Barrie, Ontario, Canada',
  email: 'gandhiyakshi123@gmail.com',
  linkedin: 'https://www.linkedin.com/in/yakshi-gandhi-64712a200',
  github: 'https://github.com/gandhiyakshi123',
  languages: ['English', 'Gujarati', 'Hindi'],
  about: [
    'I am an adaptable I&IT professional in the Ontario Public Service, working across systems analysis, multimedia, and technical support, with a focus on modernizing enterprise solutions and digital transformation.',
    'Currently, as a Multi Media Programmer with the Ontario Provincial Police, I maintain and administer learning management systems and classroom technology for e-learning, building content with SQL, HTML, and JavaScript alongside AV tools.',
    'Previously, I supported applications at the Ontario Ministry of Health using Azure, Active Directory, Power BI, MFA/SSO, eSMT, and Office 365, and worked as a Programmer Analyst at the Ministry of Children, Community and Social Services on enterprise architecture, Power Apps, analytics, microservices with Docker and Kubernetes, and AI strategy and data governance.',
  ],
};

export const experience: Experience[] = [
  {
    role: 'Multi Media Programmer',
    organization: 'Ontario Provincial Police (OPP)',
    period: 'Jan 2025 — Present',
    location: 'Orillia, Ontario',
    highlights: [
      'Maintain and administer the learning management system (LMS) and classroom technology that support e-learning at the Provincial Police Academy.',
      'Build multimedia learning content with HTML, JavaScript, CSS, Excel, and Transact-SQL.',
      'Support AV and video-conferencing systems and troubleshoot performance issues.',
      'Train end users and collaborate with instructional designers on learning delivery.',
    ],
    tags: ['LMS', 'HTML', 'JavaScript', 'Transact-SQL', 'AV Systems', 'E-learning'],
  },
  {
    role: 'Systems Analyst / Programmer',
    organization: 'Health | Santé — Ontario Ministry of Health',
    period: 'Nov 2023 — Jul 2024',
    location: 'Greater Toronto Area',
    highlights: [
      'Systems analysis, design, development, and testing for ministry applications, including ongoing maintenance and workflow automation.',
      'Implemented and supported MFA/SSO, Azure cloud applications, and case management systems.',
      'Built Power BI reports and supported Office 365 and Active Directory administration.',
      'Provided Tier 2 support through eSMT.',
    ],
    tags: ['Azure', 'Power BI', 'Active Directory', 'MFA/SSO', 'Office 365', 'eSMT'],
  },
  {
    role: 'Programmer Analyst',
    organization: 'Children, Community and Social Services (MCCSS)',
    period: 'Jan 2023 — Aug 2023',
    location: 'North York, Ontario',
    highlights: [
      'Worked within ITIL processes on enterprise architecture, AODA compliance, and analytics reporting.',
      'Documented and trained users on Power BI; designed Power Apps solutions.',
      'Explored Service Mesh and microservices with Azure API Management, Kubernetes, and Docker.',
      'Contributed to AIRE and AI strategy projects and DLP RACI reports.',
    ],
    tags: ['Power Apps', 'Power BI', 'Enterprise Architecture', 'Kubernetes', 'Docker', 'ITIL', 'AODA'],
  },
];

export const earlyExperience =
  'Earlier experience includes food-service roles in Barrie (2021–2022), building customer-service and teamwork skills alongside my studies.';

export const skillGroups: SkillGroup[] = [
  {
    title: 'Programming',
    skills: [
      'JavaScript',
      'Java',
      'C#',
      'ASP.NET MVC',
      'Angular',
      'HTML/CSS',
      'jQuery',
      'SQL / Transact-SQL',
      'PowerShell',
      'OOP',
      'TDD/BDD',
    ],
  },
  {
    title: 'Platforms & Cloud',
    skills: [
      'Microsoft Azure',
      'Power Platform / Power Apps',
      'Power BI',
      'Office 365',
      'Active Directory',
      'Kubernetes',
      'Docker (exposure)',
      'SSIS / ETL',
      'Salesforce Admin',
      'Jira Service Desk',
      'eSMT',
    ],
  },
  {
    title: 'Analysis & Delivery',
    skills: [
      'Systems Analysis & Design',
      'Business Analysis',
      'Data Analytics & Reporting',
      'ITIL',
      'Agile & Waterfall',
      'Project Management',
      'Technical Documentation',
      'AODA',
      'UI Design',
      'Technical Support & Troubleshooting',
    ],
  },
];

export const projects: Project[] = [
  {
    name: 'Project Management App',
    year: '2026',
    description:
      'A full-stack project tracker with a REST API, automatic database setup and seeding, and smoke tests covering create, read, and delete flows.',
    tech: ['Node.js', 'Express', 'SQLite'],
    repo: 'https://github.com/gandhiyakshi123/project-management-app',
  },
  {
    name: 'All Things Movies and TV App',
    year: '2024',
    description:
      'A Microsoft Power Apps canvas app for browsing movies and TV shows, connected to the OMDB API. Documented as a case study with screens and setup steps.',
    tech: ['Power Apps', 'OMDB API'],
    repo: 'https://github.com/gandhiyakshi123/All-Things-Movies-and-TV-App',
  },
  {
    name: 'iOS Advanced Calculator',
    year: '2023',
    description:
      'A native iOS calculator app built with Swift and UIKit storyboards, with a demo video and design documentation in the repo.',
    tech: ['Swift', 'UIKit', 'Xcode'],
    repo: 'https://github.com/gandhiyakshi123/iOS_Application-Advanced_Calculator',
  },
  {
    name: 'See-N-Say Storymaker',
    year: '2022',
    description:
      'A playful static web app that generates random stories from selectable sentence parts, with accessible output and a clean, responsive layout.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    repo: 'https://github.com/gandhiyakshi123/see-n-say-storymaker',
  },
  {
    name: 'My To-Do Lists',
    year: '2022',
    description:
      'A browser-based to-do list with add, check, and delete actions, Enter-key support, and localStorage persistence so tasks survive a refresh.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    repo: 'https://github.com/gandhiyakshi123/My-TO-DO-LISTS',
  },
  {
    name: 'Movies Reviews API',
    year: '2022',
    description:
      'A movie-review search app using the NYTimes Movies API, with keyword search, graceful handling of missing images, and user-supplied API key support.',
    tech: ['JavaScript', 'NYTimes API'],
    repo: 'https://github.com/gandhiyakshi123/Movies-Reviews-Api',
  },
];

export const education = {
  school: 'Georgian College',
  credential: 'Ontario College Diploma (Co-op), Computer Programming',
  period: 'May 2021 — Aug 2023',
  details: "GPA 4.24 · Dean's List",
  courses: [
    'Advanced Object-Oriented Programming',
    'Advanced Web Programming',
    'Relational Database',
    'Rapid Application Development',
    'Mainframe Environment',
  ],
  tools: ['ASP.NET', 'C#', 'Java', 'JavaScript', 'HTML/CSS', 'PHP', 'Swift', 'Arduino'],
};

export const awards = [
  {
    title: 'First Place — 4th Annual Phenomenal OPS Microsoft Power Platform Hackathon',
    period: 'Mar 2023',
  },
];

export const certifications = [
  'Career Essentials in Data Analysis — Microsoft / LinkedIn',
  'Career Essentials in Business Analysis — Microsoft / LinkedIn',
  'Power Platform Fundamentals (PL-900) certification preparation',
  'Getting Started with Power BI',
  'Learning Kubernetes',
  'Learning ITIL',
  'Project Management Foundations',
  "Dean's List (×4) — Georgian College",
];

export const volunteering = [
  {
    role: 'DEI Committee Member',
    organization: 'Health | Santé — Ontario Ministry of Health',
    period: 'Nov 2023 — Jul 2024',
  },
  {
    role: 'Canvasser',
    organization: 'Federated Health Charities',
    period: 'May — Jun 2023',
  },
];
