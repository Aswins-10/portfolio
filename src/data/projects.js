const projects = [
  {
    id: 1,
    title: 'Portfolio Website',
    category: 'Frontend',
    description:
      'Responsive personal portfolio built with React, showing my skills, projects, and contact details with a modern UI.',
    image: require('../assets/project1.jpg'),
    tech: ['React', 'JavaScript', 'CSS'],
    github: 'https://github.com/yourusername/portfolio', // <- put your actual repo
    demo: 'https://yourportfolio.netlify.app',            // <- put your actual live link
  },
  {
    id: 2,
    title: 'Clinic Management System',
    category: 'Full-Stack',
    description:
      'Clinic management app with doctor module, appointments, and prescription handling (medicine & lab tests).',
    image: require('../assets/project2.jpg'),
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    github: 'https://github.com/yourusername/clinic-app', // update this
    demo: 'https://clinic-demo.netlify.app',              // or leave empty string if not deployed
  },
  {
    id: 3,
    title: 'Machine Learning Model',
    category: 'ML / Data',
    description:
      'A small machine learning project experimenting with model training, evaluation, and visualization.',
    image: require('../assets/project3.jpg'),
    tech: ['Python', 'NumPy', 'Pandas', 'Scikit-learn'],
    github: 'https://github.com/yourusername/ml-project', // update this
    demo: '#',                                            // keep "#" if you don’t have a demo
  },
];

export default projects;

