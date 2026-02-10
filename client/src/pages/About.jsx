import { motion } from 'framer-motion';
import './About.css';

function About() {
  const values = [
    {
      icon: <i className="fa-solid fa-award"></i>,
      title: 'Quality',
      description: 'We never compromise on quality and craftsmanship'
    },
    {
      icon: <i className="fa-solid fa-handshake"></i>,
      title: 'Integrity',
      description: 'Honest and transparent in all our dealings'
    },
    {
      icon: <i className="fa-solid fa-shield-halved"></i>,
      title: 'Safety',
      description: 'Prioritizing safety on every job site'
    },
    {
      icon: <i className="fa-solid fa-lightbulb"></i>,
      title: 'Innovation',
      description: 'Using cutting-edge technology and methods'
    }
  ];


  const certifications = [
    'ISO 9001:2015 Certified',
    'LEED Accredited Professional',
    'OSHA Safety Certified',
    'Licensed & Insured',
    'Better Business Bureau A+ Rating',
    'Green Building Certified'
  ];

  return (
    <div className="about-page">
      <section className="page-header">
        <div className="container">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            About Construction Company
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Building Excellence Since 1995
          </motion.p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="about-grid">
            <div className="about-content">
              <h2 className="section-title">Strategic Engineering & Excellence</h2>
              <p>
                Established in 1995, **Construction Company** was founded on a commitment to
                technical precision and architectural integrity. What began as a specialized
                consultancy has evolved into a comprehensive construction leader, known for
                delivering complex projects with uncompromising quality.
              </p>
              <p>
                Our legacy spans over three decades and more than 500 successfully executed
                projects. We bridge the gap between visionary design and structural reality,
                leveraging deep industry expertise to navigate the most challenging
                construction environments.
              </p>
              <p>
                At Construction Company, we don't just build structures; we engineer the
                foundations of the future through sustainable practices and advanced
                project management methodologies.
              </p>
            </div>
            <div className="about-image">
              <img src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=600" alt="Construction site" />
            </div>
          </div>
        </div>
      </section>

      <section className="section mission-section">
        <div className="container">
          <div className="mission-grid">
            <motion.div
              className="mission-card"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3><i className="fa-solid fa-compass-drafting"></i> Technical Mission</h3>
              <p>
                To provide industry-leading construction solutions through technical
                excellence, rigorous safety protocols, and a client-centric approach that
                solidifies long-term value.
              </p>
            </motion.div>
            <motion.div
              className="mission-card"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3><i className="fa-solid fa-mountain-sun"></i> Strategic Vision</h3>
              <p>
                To redefine the construction landscape as the region's most innovative
                partner, setting new benchmarks for sustainability and execution
                intelligence.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section values-section">
        <div className="container">
          <h2 className="section-title">Our Core Values</h2>
          <div className="values-grid">
            {values.map((value, idx) => (
              <div key={idx} className="value-card">
                <div className="value-icon">{value.icon}</div>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section certifications-section">
        <div className="container">
          <h2 className="section-title">Certifications & Recognition</h2>
          <p className="section-subtitle">
            Our commitment to excellence is recognized by industry leaders
          </p>
          <div className="certifications-grid">
            {certifications.map((cert, idx) => (
              <div key={idx} className="cert-badge">
                <span className="cert-icon">✓</span>
                <span>{cert}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;