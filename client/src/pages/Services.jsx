import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import './Services.css';

function Services() {
  const services = [
    {
      title: 'Structural Residential Engineering',
      icon: <i className="fa-solid fa-house"></i>,
      description: 'Comprehensive residential construction specializing in custom estates and multi-family developments, engineered for longevity and architectural performance.',
      features: [
        'Custom Architectural Design',
        'Precision Foundation Engineering',
        'Luxury Estate Development',
        'Sustainable Multi-Family Housing',
        'High-End Residential Extensions'
      ]
    },
    {
      title: 'Commercial & Industrial Infrastructure',
      icon: <i className="fa-solid fa-building"></i>,
      description: 'Large-scale commercial solutions for corporate and industrial clients. We deliver high-performance workspaces and robust logistical facilities.',
      features: [
        'Corporate Office Complexes',
        'Modern Retail Developments',
        'Industrial Warehousing',
        'Specialized Medical Facilities',
        'Hospitality & Restaurant Infrastructure'
      ]
    },
    {
      title: 'Adaptive Reuse & Restoration',
      icon: <i className="fa-solid fa-screwdriver-wrench"></i>,
      description: 'Preserving structural heritage while integrating modern efficiency. Our restoration services balance historical integrity with contemporary safety standards.',
      features: [
        'Strategic Kitchen Optimization',
        'Master Suite Reconfiguration',
        'Sub-Level Engineering & Finishing',
        'Comprehensive Building Envelopes',
        'Historic Heritage Restoration'
      ]
    },
    {
      title: 'Integrated Architectural Finishes',
      icon: <i className="fa-solid fa-ruler-combined"></i>,
      description: ' meticulous interior and exterior finishing that defines the project aesthetic. We combine artisan craftsmanship with modern material science.',
      features: [
        'Strategic Interior Architecture',
        'High-Performance Surface Coatings',
        'Precision Flooring Solutions',
        'Advanced Landscape Engineering',
        'Premium Outdoor Environment Design'
      ]
    }
  ];

  return (
    <div className="services-page">
      <section className="page-header">
        <div className="container">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Our Services
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Comprehensive Construction Solutions
          </motion.p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="services-intro">
            <h2 className="section-title">What We Offer</h2>
            <p className="section-subtitle">
              Construction Company provides a full range of construction services designed to
              meet your specific needs. Our experienced team delivers quality results on every project.
            </p>
          </div>

          <div className="services-detailed-grid">
            {services.map((service, idx) => (
              <motion.div
                key={idx}
                className="service-detailed-card"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <div className="service-header">
                  <div className="service-large-icon">{service.icon}</div>
                  <h3>{service.title}</h3>
                </div>
                <p className="service-description">{service.description}</p>
                <ul className="service-features">
                  {service.features.map((feature, i) => (
                    <li key={i}>✓ {feature}</li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section process-section">
        <div className="container">
          <h2 className="section-title">Execution Methodology</h2>
          <p className="section-subtitle">Our disciplined approach to delivering excellence</p>

          <div className="process-steps">
            <div className="process-step">
              <div className="step-number">01</div>
              <h4>Strategic Advisory</h4>
              <p>Aligning vision, feasibility, and technical constraints for optimal project take-off.</p>
            </div>
            <div className="process-step">
              <div className="step-number">02</div>
              <h4>Design & Planning</h4>
              <p>Deployment of rigorous blueprints and technical specifications for precision execution.</p>
            </div>
            <div className="process-step">
              <div className="step-number">03</div>
              <h4>Industrial Execution</h4>
              <p>Deployment of specialized crews and advanced machinery for rapid, safe realization.</p>
            </div>
            <div className="process-step">
              <div className="step-number">04</div>
              <h4>Quality Assurance</h4>
              <p>Final diagnostic review and seamless transition to project occupancy.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section cta-section">
        <div className="container">
          <h2>Ready to Get Started?</h2>
          <p>Contact us today for a free consultation and quote</p>
          <Link to="/contact" className="btn btn-primary">Request a Quote</Link>
        </div>
      </section>
    </div>
  );
}

export default Services;