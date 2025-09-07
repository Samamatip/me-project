// Skills data
const skills = [
  'Python', 'JavaScript', 'React', 'Node.js', 'Django', 'SQL & NoSQL', 'AWS', 'ETL Pipelines', 'PostgreSQL', 'MongoDB', 'Azure', 'Spark', 'Airflow', 'Git', 'Docker', 'Agile', 'CI/CD', 'Big Data', 'Data Viz', 'Warehousing', 'Pandas', 'NumPy', 'Modeling', 'ML Basics', 'REST APIs', 'Express.js', 'TypeScript', 'Tailwind', 'Next.js', 'GraphQL'
];

const skillsList = document.querySelector('.skills-list');
skills.forEach(skill => {
  const li = document.createElement('li');
  li.textContent = skill;
  skillsList.appendChild(li);
});

// Projects data
const projects = [
  {
    name: 'Portfolio Website',
    description: 'Personal portfolio built with HTML, CSS, and JavaScript.',
    link: 'https://github.com/samsonolusola/portfolio',
  },
  {
    name: 'Data Pipeline',
    description: 'Automated ETL pipeline for analytics using Python and Airflow.',
    link: 'https://github.com/samsonolusola/data-pipeline',
  },
];

const projectsList = document.querySelector('.projects-list');
projects.forEach(project => {
  const card = document.createElement('div');
  card.className = 'project-card';
  card.innerHTML = `
    <h3>${project.name}</h3>
    <p>${project.description}</p>
    <a href="${project.link}" target="_blank">View on GitHub</a>
  `;
  projectsList.appendChild(card);
});

// Simple fade-in animation for project cards
window.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.project-card').forEach((card, i) => {
    card.style.opacity = 0;
    setTimeout(() => {
      card.style.transition = 'opacity 0.7s';
      card.style.opacity = 1;
    }, 200 * i);
  });
});
