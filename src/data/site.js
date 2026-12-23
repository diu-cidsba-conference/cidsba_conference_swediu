// Single source of truth for verified conference facts.
export const conference = {
  short: 'CIDSSE 2027',
  full: 'International Conference on Computational Intelligence, Data Science and Software Engineering',
  datesLabel: '13–14 November 2027',
  start: '2027-11-13T09:00:00+06:00',
  venue: 'Daffodil Smart City (DSC), Birulia, Savar, Dhaka',
  host: 'Department of Software Engineering, Daffodil International University',
  email: 'cidsse@daffodilvarsity.edu.bd',
  phone: '09617-901212',
  url: 'http://cidsse.daffodilvarsity.edu.bd',
};

// iso = end of day (Dhaka) on which the milestone falls.
export const milestones = [
  { key: 'announce', label: 'Call for papers announced', display: 'June 2026', day: null, mon: 'Jun', year: 2026, iso: '2026-06-30', kind: 'info' },
  { key: 'submit', day: 10, mon: 'Jun', year: 2027, label: 'Paper submission deadline', display: '10 June 2027', iso: '2027-06-10', kind: 'deadline' },
  { key: 'notify', day: 2, mon: 'Aug', year: 2027, label: 'Acceptance notification', display: '2 August 2027', iso: '2027-08-02', kind: 'info' },
  { key: 'early', day: 19, mon: 'Aug', year: 2027, label: 'Early-bird registration ends', display: '19 August 2027', iso: '2027-08-19', kind: 'deadline' },
  { key: 'reg', day: 18, mon: 'Oct', year: 2027, label: 'Registration deadline', display: '18 October 2027', iso: '2027-10-18', kind: 'deadline' },
  { key: 'conf', day: '13–14', mon: 'Nov', year: 2027, label: 'Conference', display: '13–14 November 2027', iso: '2027-11-14', kind: 'event' },
];

export const tracks = [
  { title: 'Computational Intelligence and Intelligent Systems', topics: 'Computational Intelligence, Neural Networks, Fuzzy Systems, UAV Intelligence, Intelligent Agents, Intelligent Systems, Reasoning Systems, Optimization, Multi-Agent Systems, Edge Intelligence, Robotics, Human-Centered AI, Trustworthy AI, Sustainable AI' },
  { title: 'Machine Learning, Deep Learning and Data Science', topics: 'Machine Learning, Deep Learning, Reinforcement Learning, Self-Supervised Learning, Federated Learning, Explainable AI, Big Data Analytics, High-Dimensional Data Analysis, Applications in Time-series Forecasting, Reliability Modeling and Predictive Maintenance for engineered systems, Large Language Models, Quantum Machine Learning, Privacy-Preserving Machine Learning' },
  { title: 'Intelligent Business Data Analytics and Decision Support', topics: 'Data Analytics, Business Intelligence, Pattern Recognition, Time-Series Analysis, Anomaly Detection, Recommender Systems, Uncertainty Modeling, Risk Analytics' },
  { title: 'Intelligent Applications in Health, Bioinformatics and Smart Systems', topics: 'Healthcare AI, Bioinformatics, Computational Biology, Smart Healthcare, Internet of Medical Things, Intelligent Transportation, Cyber-Physical Systems, IoT' },
  { title: 'Emerging Trends and Innovations in Software Engineering', topics: 'Software Architecture, Software Testing, Quality Assurance, DevOps, Continuous Integration and Continuous Deployment (CI/CD), AI-Driven Software Engineering, Software Maintenance, Requirements Engineering, Cloud-Native Software Development and Microservices, Software Project Management and Agile Methodologies' },
];

export const host = { name: 'Daffodil International University', role: 'Host university', logo: '/images/diu-logo.png', url: 'https://daffodilvarsity.edu.bd' };
export const technical = { name: 'IEEE Computational Intelligence Society', short: 'IEEE CIS', role: 'Technical support', url: 'https://cis.ieee.org' };

export const partners = [
  // { name: 'IEEE Computational Intelligence Society', short: 'IEEE CIS' }, // hidden for now
  { name: 'AI Task Force', logo: '/images/partners/ai-task-force.png' },
  { name: 'Department of Software Engineering, DIU', logo: '/images/partners/swe-dept.png' },
  { name: 'Data Science Lab, DIU', logo: '/images/partners/data-science-lab.png' },
  { name: 'Software Engineering Club, DIU', logo: '/images/partners/se-club.png' },
  { name: 'SQAT, DIU', logo: '/images/partners/sqat.png' },
];

export const places = [
  { name: 'Daffodil Smart City', detail: 'The campus hosting CIDSSE 2027.', image: '/images/places/daffodil.jpg' },
  { name: 'Lalbagh Fort', detail: 'A Mughal-era fort complex in Old Dhaka.', image: '/images/places/lalbagh.jpg' },
  { name: 'Ahsan Manzil', detail: 'The Pink Palace on the Buriganga River.', image: '/images/places/ahsan-manzil.jpg' },
  { name: 'National Parliament', detail: "Louis Kahn's landmark of modern architecture.", image: '/images/places/parliament.jpg' },
];
