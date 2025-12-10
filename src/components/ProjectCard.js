import React from 'react';

function ProjectCard({ project }) {
  return (
    <div style={styles.card}>
      <img src={project.image} alt={project.title} style={styles.image} />
      <h3>{project.title}</h3>
      <p>{project.category}</p>
      <div style={styles.links}>
        <a href={project.github} target="_blank" rel="noreferrer">GitHub</a>
        <a href={project.demo} target="_blank" rel="noreferrer">Live Demo</a>
      </div>
    </div>
  );
}

const styles = {
  card: {
    backgroundColor: '#fff',
    padding: '15px',
    borderRadius: '10px',
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
    textAlign: 'center',
    marginBottom: '20px',
  },
  image: {
    width: '100%',
    height: '180px',
    objectFit: 'cover',
    borderRadius: '8px',
    marginBottom: '10px',
  },
  links: {
    display: 'flex',
    justifyContent: 'space-around',
    marginTop: '10px',
  }
};

export default ProjectCard;
