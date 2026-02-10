import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Hero from '../components/Hero';
import './Home.css';

function Home() {
  const stats = [
    {
      icon: <i className="fa-solid fa-house-chimney"></i>,
      number: '500+',
      label: 'Projects Completed'
    },
    {
      icon: <i className="fa-solid fa-handshake"></i>,
      number: '450+',
      label: 'Happy Clients'
    },
    {
      icon: <i className="fa-solid fa-helmet-safety"></i>,
      number: '50+',
      label: 'Expert Workers'
    },
    {
      icon: <i className="fa-solid fa-building-shield"></i>,
      number: '25+',
      label: 'Years Experience'
    }
  ];


  const services = [
    {
      icon: <i className="fa-solid fa-house"></i>,
      title: 'Residential',
      description: 'Custom homes built to your specifications'
    },
    {
      icon: <i className="fa-solid fa-building"></i>,
      title: 'Commercial',
      description: 'Office buildings and retail spaces'
    },
    {
      icon: <i className="fa-solid fa-screwdriver-wrench"></i>,
      title: 'Renovation',
      description: 'Transform your existing space'
    },
    {
      icon: <i className="fa-solid fa-ruler-combined"></i>,
      title: 'Interior Design',
      description: 'Beautiful interiors that inspire'
    }
  ];


  return (
    <div className="home">
      <Hero />

      <section className="section about-preview">
        <div className="container">
          <div className="about-preview-grid">
            <motion.div
              className="about-preview-content"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="section-title">Welcome to Construction Company</h2>
              <p className="section-subtitle">
                With over 25 years of experience, we are your trusted partner in construction excellence.
              </p>
              <p>
                Construction Company has been transforming visions into reality since 1995.
                Our commitment to quality, safety, and customer satisfaction has made us a
                leader in the construction industry.
              </p>
              <p>
                We specialize in residential, commercial, and industrial projects, delivering
                exceptional results on time and within budget. Our team of experienced professionals
                ensures every project meets the highest standards.
              </p>
              <Link to="/about" className="btn btn-primary">Learn More About Us</Link>
            </motion.div>
            <motion.div
              className="about-preview-image"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <img src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600" alt="Construction Company team" />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section stats-section">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                className="stat-card"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <div className="stat-icon">{stat.icon}</div>
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section services-preview">
        <div className="container">
          <h2 className="section-title">Our Services</h2>
          <p className="section-subtitle">
            Comprehensive construction solutions for all your needs
          </p>
          <div className="services-grid">
            {services.map((service, idx) => (
              <motion.div
                key={idx}
                className="service-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <div className="service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </motion.div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '40px' }}>
            <Link to="/services" className="btn btn-primary">View All Services</Link>
          </div>
        </div>
      </section>

      <section className="section cta-section">
        <div className="container">
          <h2>Ready to Start Your Project?</h2>
          <p>Get a free consultation and quote today</p>
          <Link to="/contact" className="btn btn-primary">Contact Us Now</Link>
        </div>
      </section>
    </div>
  );
}

export default Home;