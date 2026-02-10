import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { motion, useScroll, useTransform } from 'framer-motion';
import './ProjectDetail.css';

function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);

  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 500], [0, 150]);
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0]);

  useEffect(() => {
    fetchProject();
    window.scrollTo(0, 0);
  }, [id]);

  const fetchProject = async () => {
    try {
      const response = await axios.get(`/api/projects/${id}`);
      setProject(response.data);
    } catch (error) {
      console.error('Error fetching project:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="pd-loading">
        <div className="pd-loader-icon"></div>
        <p>REFINING DATA...</p>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="pd-not-found">
        <h2>STRUCTURE NOT FOUND</h2>
        <button onClick={() => navigate('/projects')} className="btn btn-primary">GO BACK</button>
      </div>
    );
  }

  const meta = {
    location: project.location || "Silicon Valley, CA",
    status: project.status || "Completed",
    area: project.area || "12,000 SQ.FT",
    year: project.completionYear || new Date(project.createdAt).getFullYear(),
    client: project.client || "Bespoke Institutional"
  };

  return (
    <div className="pd-wrapper">
      {/* IMPROVED HERO: HIGH VISIBILITY */}
      <section className="pd-hero">
        <motion.div className="pd-hero-bg" style={{ y: heroY }}>
          <img src={project.images[0]} alt={project.title} />
          <div className="pd-hero-overlay"></div>
        </motion.div>

        <div className="container">
          <motion.div
            className="pd-hero-content"
            style={{ opacity: heroOpacity }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="pd-category-tag">{project.category}</div>
            <h1 className="pd-title">{project.title}</h1>
            <div className="pd-hero-meta">
              <div className="pdm-item">
                <label>LOCATION</label>
                <span>{meta.location}</span>
              </div>
              <div className="pdm-item">
                <label>STATUS</label>
                <span>{meta.status}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* PROJECT OVERVIEW */}
      <section className="pd-info section">
        <div className="container">
          <div className="pd-grid">
            <div className="pd-content">
              <h2 className="pd-subheading">PROJECT OVERVIEW</h2>
              <div className="pd-description">
                <p>{project.description}</p>
                <p>
                  At Construction Company, we deliver technical excellence through rigid engineering standards
                  and innovative project management. This {project.category.toLowerCase()} development
                  was executed with a focus on durability, safety, and modern aesthetic integration.
                </p>
              </div>

              <div className="pd-highlights">
                <div className="pdh-item">
                  <i className="fa-solid fa-check"></i>
                  <span>Structural Integrity Analysis</span>
                </div>
                <div className="pdh-item">
                  <i className="fa-solid fa-check"></i>
                  <span>High-Efficiency MEP Systems</span>
                </div>
                <div className="pdh-item">
                  <i className="fa-solid fa-check"></i>
                  <span>Sustainable Material Selection</span>
                </div>
              </div>
            </div>

            <aside className="pd-sidebar">
              <div className="pd-meta-card">
                <div className="pdm-row">
                  <label>AREA</label>
                  <span>{meta.area}</span>
                </div>
                <div className="pdm-row">
                  <label>COMPLETION</label>
                  <span>{meta.year}</span>
                </div>
                <div className="pdm-row">
                  <label>CLIENT</label>
                  <span>{meta.client}</span>
                </div>
                <button onClick={() => navigate('/contact')} className="btn btn-primary pd-cta-btn">
                  INQUIRE ABOUT SIMILAR PROJECT
                </button>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* SIMPLIFIED GALLERY GRID */}
      <section className="pd-gallery section">
        <div className="container">
          <h2 className="pd-subheading center">PROJECT GALLERY</h2>
          <div className="pd-gallery-grid">
            {project.images.map((img, i) => (
              <motion.div
                key={i}
                className={`pd-gallery-item ${i === 0 ? 'large' : ''}`}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <img src={img} alt={`${project.title} view ${i + 1}`} />
                <div className="pd-gallery-hover">
                  <i className="fa-solid fa-magnifying-glass-plus"></i>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default ProjectDetail;
