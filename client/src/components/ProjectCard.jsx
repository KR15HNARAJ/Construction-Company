import React from 'react';
import { Link } from 'react-router-dom';
import './ProjectCard.css';

function ProjectCard({ project }) {
  return (
    <div className="project-card">
      <div className="project-image">
        <img src={project.images[0]} alt={project.title} />
        <div className="project-overlay">
          <Link to={`/projects/${project._id}`} className="view-details">
            View Details
          </Link>
        </div>
      </div>
      <div className="project-info">
        <span className="project-category">{project.category}</span>
        <h3>{project.title}</h3>
        <p>{project.description.substring(0, 100)}...</p>
      </div>
    </div>
  );
}

export default ProjectCard;