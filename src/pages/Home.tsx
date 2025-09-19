import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  useEffect(() => {
    // Add scroll animation
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate');
        }
      });
    }, observerOptions);

    const animateElements = document.querySelectorAll('.scroll-animate');
    animateElements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section className="hero-section d-flex align-items-center">
        <div className="container hero-content">
          <div className="row align-items-center">
            <div className="col-lg-6 animate-fade-in-left">
              <h1 className="hero-title">
                Shaping Tommorow with clear Vision
              </h1>
              <p className="hero-subtitle">
                At Maksvision, we bridge the gap between education and technology,
                providing innovative solutions that transform learning experiences
                and drive business growth with cutting-edge digital solutions.
              </p>
              <div className="d-flex flex-wrap gap-3 mt-4">
                <Link to="/services" className="btn btn-primary btn-lg">
                  <i className="bi bi-rocket-takeoff me-2"></i>
                  Explore Our Services in detail
                </Link>
                <Link to="/contact" className="btn btn-primary btn-lg">
                  <i className="bi bi-chat-dots me-2"></i>
                  Contact Us
                </Link>
              </div>
            </div>
            <div className="col-lg-6 text-center animate-fade-in-right">
              <div className="hero-image mt-5 mt-lg-0">
                <div className="animate-float">
                  <i className="bi bi-laptop display-1 text-white mb-4"></i>
                </div>
                <div className="row mt-4">
                  <div className="col-4">
                    <div className="animate-float">
                      <i className="bi bi-book display-4 text-white opacity-75"></i>
                    </div>
                  </div>
                  <div className="col-4">
                    <div className="animate-float" style={{ animationDelay: '1s' }}>
                      <i className="bi bi-code-slash display-4 text-white opacity-75"></i>
                    </div>
                  </div>
                  <div className="col-4">
                    <div className="animate-float" style={{ animationDelay: '0.5s' }}>
                      <i className="bi bi-gear display-4 text-white opacity-75"></i>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-5 bg-pattern">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-10 text-center scroll-animate">
              <h2 className="section-title display-5 fw-bold">
                About <span className="gradient-text">MaksVision</span>
              </h2>
              <p className="lead text-muted mb-5">
                We are a forward-thinking company specializing in educational technology
                and IT services. Our mission is to empower institutions and businesses
                with cutting-edge solutions that enhance learning outcomes and operational efficiency.
              </p>
              <div className="row">
                <div className="col-md-4 mb-4 scroll-animate">
                  <div className="card service-card h-100">
                    <div className="feature-item">
                      <i className="bi bi-award feature-icon"></i>
                      <h5 className="fw-bold">Excellence</h5>
                      <p className="text-muted">Delivering top-quality solutions with attention to detail</p>
                    </div>
                  </div>
                </div>
                <div className="col-md-4 mb-4 scroll-animate" style={{ animationDelay: '0.2s' }}>
                  <div className="card service-card h-100">
                    <div className="feature-item">
                      <i className="bi bi-lightbulb feature-icon"></i>
                      <h5 className="fw-bold">Innovation</h5>
                      <p className="text-muted">Cutting-edge technology and creative problem-solving</p>
                    </div>
                  </div>
                </div>
                <div className="col-md-4 mb-4 scroll-animate" style={{ animationDelay: '0.4s' }}>
                  <div className="card service-card h-100">
                    <div className="feature-item">
                      <i className="bi bi-people feature-icon"></i>
                      <h5 className="fw-bold">Partnership</h5>
                      <p className="text-muted">Building lasting relationships with our clients</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="row">
            <div className="col-12 text-center mb-5 scroll-animate">
              <h2 className="section-title display-5 fw-bold">Our Core Services</h2>
              <p className="lead text-muted">
                Comprehensive solutions for education and technology needs
              </p>
            </div>
          </div>

          <div className="row">
            <div className="col-lg-6 mb-4 scroll-animate">
              <div className="card service-card h-100">
                <div className="card-body text-center p-5">
                  <i className="bi bi-mortarboard service-icon"></i>
                  <h3 className="card-title fw-bold mb-3">TechEd Solutions</h3>
                  <p className="card-text text-muted mb-4">
                    Empowering students and institutions through hands-on workshops, expert-led seminars, and personalized academic project support designed to boost practical skills and real world learning.
                  </p>
                  <ul className="list-unstyled text-start mb-4">
                    <li className="mb-2">
                      <i className="bi bi-check-circle text-success me-2"></i>
                      Technical Workshops & Training Sessions
                    </li>
                    <li className="mb-2">
                      <i className="bi bi-check-circle text-success me-2"></i>
                      Industry-Relevant Seminars & Expert Talks
                    </li>
                    <li className="mb-2">
                      <i className="bi bi-check-circle text-success me-2"></i>
                      Personal project guidance
                    </li>
                    <li className="mb-2">
                      <i className="bi bi-check-circle text-success me-2"></i>
                      Hands-On Skill Development Programs
                    </li>
                  </ul>
                  <Link to="/services" className="btn btn-outline-primary">
                    <i className="bi bi-arrow-right me-2"></i>
                    Learn More
                  </Link>
                </div>
              </div>
            </div>

            <div className="col-lg-6 mb-4 scroll-animate" style={{ animationDelay: '0.2s' }}>
              <div className="card service-card h-100">
                <div className="card-body text-center p-5">
                  <i className="bi bi-laptop service-icon"></i>
                  <h3 className="card-title fw-bold mb-3">IT Services</h3>
                  <p className="card-text text-muted mb-4">
                    We offer comprehensive IT solutions, including modern web development, custom software applications, and expert technology consulting — all tailored to meet your business goals and drive digital growth.
                  </p>
                  <ul className="list-unstyled text-start mb-4">
                    <li className="mb-2">
                      <i className="bi bi-check-circle text-success me-2"></i>
                      Website & App Development
                    </li>
                    <li className="mb-2">
                      <i className="bi bi-check-circle text-success me-2"></i>
                      Software Solutions
                    </li>
                    <li className="mb-2">
                      <i className="bi bi-check-circle text-success me-2"></i>
                      Tech Consulting
                    </li>
                    <li className="mb-2">
                      <i className="bi bi-check-circle text-success me-2"></i>
                      Digital Transformation
                    </li>
                  </ul>
                  <Link to="/services" className="btn btn-outline-primary">
                    <i className="bi bi-arrow-right me-2"></i>
                    Learn More
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-5">
        <div className="container">
          <div className="row">
            <div className="col-12 text-center mb-5 scroll-animate">
              <h2 className="section-title display-5 fw-bold">
                Why Choose <span className="gradient-text">Maksvision</span>?
              </h2>
              <p className="lead text-muted">Three core principles that set us apart</p>
            </div>
          </div>

          <div className="row">
            <div className="col-lg-4 mb-4 scroll-animate">
              <div className="feature-item">
                <i className="bi bi-currency-dollar feature-icon"></i>
                <h4 className="fw-bold mb-3">Affordable</h4>
                <p className="text-muted">
                  Cost-effective solutions that deliver maximum value
                  without compromising on quality. We believe great
                  technology should be accessible to everyone.
                </p>
                <div className="mt-4">
                  <span className="badge bg-primary me-1">Transparent Pricing</span>
                  <span className="badge bg-primary me-2">No Hidden Costs</span>
                  <span className="badge bg-primary">Flexible Plans</span>
                </div>
              </div>
            </div>

            <div className="col-lg-4 mb-4 scroll-animate" style={{ animationDelay: '0.2s' }}>
              <div className="feature-item">
                <i className="bi bi-lightbulb feature-icon"></i>
                <h4 className="fw-bold mb-3">Innovative</h4>
                <p className="text-muted">
                  Cutting-edge technology and creative approaches
                  to solve complex challenges. We stay ahead of
                  trends to deliver future-ready solutions.
                </p>
                <div className="mt-4">
                  <span className="badge bg-primary me-2">Latest Tech</span>
                  <span className="badge bg-primary me-2">Creative Solutions</span>
                  <span className="badge bg-primary">Future-Ready</span>
                </div>
              </div>
            </div>

            <div className="col-lg-4 mb-4 scroll-animate" style={{ animationDelay: '0.4s' }}>
              <div className="feature-item">
                <i className="bi bi-arrows-expand feature-icon"></i>
                <h4 className="fw-bold mb-3">Scalable</h4>
                <p className="text-muted">
                  Future-ready solutions that grow with your
                  business and adapt to changing needs. Built
                  for performance and expansion.
                </p>
                <div className="mt-5">
                  <span className="badge bg-primary me-2">Modular Design</span>
                  <span className="badge bg-primary me-2">Easy Upgrades</span>
                  <span className="badge bg-primary">High Performance</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>



      {/* CTA Section */}
      <section className="py-5 bg-pattern">
        <div className="container text-center scroll-animate">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <h2 className="display-5 fw-bold mb-4">
                Ready to Transform Your <span className="gradient-text">Business</span>?
              </h2>
              <p className="lead text-muted mb-5">
                Let's discuss how Maksvision can help you achieve your goals with
                innovative technology solutions tailored to your needs.
              </p>
              <div className="d-flex justify-content-center gap-3 flex-wrap">
                <Link to="/contact" className="btn btn-primary btn-lg">
                  <i className="bi bi-rocket-takeoff me-2"></i>
                  Get Started Today
                </Link>
                <Link to="/ourwork" className="btn btn-outline-primary btn-lg">
                  <i className="bi bi-eye me-2"></i>
                  View Our Work
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;