import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

const Services: React.FC = () => {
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
      {/* Services Header */}
      <section className="py-5 bg-primary text-white">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8 text-center animate-slide-in-top">
              <h1 className="display-3 fw-bold mb-4">Our Services</h1>
              <p className="lead">
                Comprehensive solutions for education and technology needs
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* EdTech Solutions */}
      <section className="py-5">
        <div className="container">
          <div className="row mb-5">
            <div className="col-12 text-center scroll-animate">
              <h2 className="section-title display-5 fw-bold">
                <i className="bi bi-mortarboard text-primary me-3"></i>
                TechEd Solutions
              </h2>
              <p className="lead text-muted">
                Transform education with our innovative technology solutions
              </p>
            </div>
          </div>

          <div className="row">
            <div className="col-lg-4 mb-4 scroll-animate">
              <div className="card service-card h-100">
                <div className="card-body text-center p-5">
                  <i className="bi bi-laptop service-icon"></i>
                  <h4 className="card-title fw-bold mb-3">Technical Workshops & Expert-Led Seminars</h4>
                  <p className="card-text text-muted mb-4">
                    Interactive workshops and expert seminars focused on real-world tech skills and emerging tools for students and educators.
                  </p>
                  <ul className="list-unstyled text-start mb-4">
                    <li className="mb-2">
                      <i className="bi bi-check-circle text-success me-2"></i>
                      Sessions by professionals
                    </li>
                    <li className="mb-2">
                      <i className="bi bi-check-circle text-success me-2"></i>
                      Using latest tech
                    </li>
                    <li className="mb-2">
                      <i className="bi bi-check-circle text-success me-2"></i>
                      Custom academic content delivery
                    </li>
                  </ul>
                  <div className="mt-auto">
                    <span className="badge bg-light text-dark me-1 mb-2">AI & ML</span>
                    <span className="badge bg-light text-dark me-1 mb-2">Flutter</span>
                    <span className="badge bg-light text-dark mb-2">React.js</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-4 mb-4 scroll-animate" style={{ animationDelay: '0.2s' }}>
              <div className="card service-card h-100">
                <div className="card-body text-center p-5">
                  <i className="bi bi-person-workspace service-icon"></i>
                  <h4 className="card-title fw-bold mb-3">Personal project guidance</h4>
                  <p className="card-text text-muted mb-4">
                    Personalized support for academic projects — including mentorship, coding help, and documentation guidance from start to finish.
                  </p>
                  <ul className="list-unstyled text-start mb-4">
                    <li className="mb-2">
                      <i className="bi bi-check-circle text-success me-2"></i>
                      One-on-one mentorship
                    </li>
                    <li className="mb-2">
                      <i className="bi bi-check-circle text-success me-2"></i>
                      Technical implementation support
                    </li>
                    <li className="mb-2">
                      <i className="bi bi-check-circle text-success me-2"></i>
                      Project report & documentation help
                    </li>
                  </ul>
                  <div className="mt-auto">
                    <span className="badge bg-light text-dark me-1 mb-2">Implementation</span>
                    <span className="badge bg-light text-dark me-1 mb-2">Mentorship</span>
                    <span className="badge bg-light text-dark mb-2">Documention</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-4 mb-4 scroll-animate" style={{ animationDelay: '0.4s' }}>
              <div className="card service-card h-100">
                <div className="card-body text-center p-5">
                  <i className="bi bi-phone service-icon"></i>
                  <h4 className="card-title fw-bold mb-3">Hands-On Skill Development Programs</h4>
                  <p className="card-text text-muted mb-4">
                    Hands-on tech learning through interactive sessions, real-time guidance, and practical project work to build job-ready skills.
                  </p>
                  <ul className="list-unstyled text-start mb-4">
                    <li className="mb-2">
                      <i className="bi bi-check-circle text-success me-2"></i>
                      Real-world project-based learning
                    </li>
                    <li className="mb-2">
                      <i className="bi bi-check-circle text-success me-2"></i>
                      Live coding & tool usage
                    </li>
                    <li className="mb-2">
                      <i className="bi bi-check-circle text-success me-2"></i>
                      Industry-relevant skill development
                    </li>
                  </ul>
                  <div className="mt-auto">
                    <span className="badge bg-light text-dark me-1 mb-2">Seminars</span>
                    <span className="badge bg-light text-dark me-1 mb-2">Internships</span>
                    <span className="badge bg-light text-dark mb-2">Courses</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* IT Services */}
      <section className="py-5 bg-light bg-pattern">
        <div className="container">
          <div className="row mb-5">
            <div className="col-12 text-center scroll-animate">
              <h2 className="section-title display-5 fw-bold">
                <i className="bi bi-gear text-primary me-3"></i>
                IT Services
              </h2>
              <p className="lead text-muted">
                Complete IT solutions to power your business growth
              </p>
            </div>
          </div>

          <div className="row">
            <div className="col-lg-4 mb-4 scroll-animate">
              <div className="card service-card h-100">
                <div className="card-body text-center p-5">
                  <i className="bi bi-globe service-icon"></i>
                  <h4 className="card-title fw-bold mb-3">Website & App Development</h4>
                  <p className="card-text text-muted mb-4">
                    Modern, responsive websites and mobile applications built
                    with the latest technologies, optimized for performance,
                    security, and user experience.
                  </p>
                  <ul className="list-unstyled text-start mb-4">
                    <li className="mb-2">
                      <i className="bi bi-check-circle text-success me-2"></i>
                      Responsive web design
                    </li>
                    <li className="mb-2">
                      <i className="bi bi-check-circle text-success me-2"></i>
                      E-commerce solutions
                    </li>
                    <li className="mb-2">
                      <i className="bi bi-check-circle text-success me-2"></i>
                      Mobile app development
                    </li>
                    <li className="mb-2">
                      <i className="bi bi-check-circle text-success me-2"></i>
                      SEO optimization
                    </li>
                  </ul>
                  <div className="mt-auto">
                    <span className="badge bg-light text-dark me-1 mb-2">Firebase</span>
                    <span className="badge bg-light text-dark me-1 mb-2">Kotlin</span>
                    <span className="badge bg-light text-dark mb-2">MERN</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-4 mb-4 scroll-animate" style={{ animationDelay: '0.2s' }}>
              <div className="card service-card h-100">
                <div className="card-body text-center p-5">
                  <i className="bi bi-building service-icon"></i>
                  <h4 className="card-title fw-bold mb-3">Software Solutions</h4>
                  <p className="card-text text-muted mb-4">
                    Custom software solutions built to streamline business operations, improve productivity, and solve real-world problems — from process automation to data management and customer interaction systems.
                  </p>
                  <ul className="list-unstyled text-start mb-4">
                    <li className="mb-2">
                      <i className="bi bi-check-circle text-success me-2"></i>
                      Workflow automation
                    </li>
                    <li className="mb-2">
                      <i className="bi bi-check-circle text-success me-2"></i>
                      Billing & invoicing systems
                    </li>
                    <li className="mb-2">
                      <i className="bi bi-check-circle text-success me-2"></i>
                      Inventory & asset management
                    </li>
                    <li className="mb-2">
                      <i className="bi bi-check-circle text-success me-2"></i>
                      Customer development
                    </li>
                  </ul>
                  <div className="mt-auto">
                    <span className="badge bg-light text-dark me-1 mb-2">Java</span>
                    <span className="badge bg-light text-dark me-1 mb-2">Spring Boot</span>
                    <span className="badge bg-light text-dark mb-2">PostgreSQL</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-4 mb-4 scroll-animate" style={{ animationDelay: '0.4s' }}>
              <div className="card service-card h-100">
                <div className="card-body text-center p-5">
                  <i className="bi bi-chat-dots service-icon"></i>
                  <h4 className="card-title fw-bold mb-3">Tech Consulting & Digital transformation</h4>
                  <p className="card-text text-muted mb-4">
                    Strategic technology consulting to help you make informed
                    decisions about your IT infrastructure, digital transformation,
                    and technology roadmap.
                  </p>
                  <ul className="list-unstyled text-start mb-4">
                    <li className="mb-2">
                      <i className="bi bi-check-circle text-success me-2"></i>
                      IT strategy planning
                    </li>
                    <li className="mb-2">
                      <i className="bi bi-check-circle text-success me-2"></i>
                      Digitalization of business
                    </li>
                    <li className="mb-2">
                      <i className="bi bi-check-circle text-success me-2"></i>
                      Technology audits
                    </li>
                    <li className="mb-2">
                      <i className="bi bi-check-circle text-success me-2"></i>
                      System optimization
                    </li>
                  </ul>
                  <div className="mt-auto">
                    <span className="badge bg-light text-dark me-1 mb-2">AWS</span>
                    <span className="badge bg-light text-dark me-1 mb-2">Azure</span>
                    <span className="badge bg-light text-dark mb-2">DevOps</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Process */}
      <section className="py-5">
        <div className="container">
          <div className="row">
            <div className="col-12 text-center mb-5 scroll-animate">
              <h2 className="section-title display-5 fw-bold">Our Service Process</h2>
              <p className="lead text-muted">
                How we deliver exceptional results for our clients
              </p>
            </div>
          </div>

          <div className="row">
            <div className="col-lg-3 col-md-6 mb-4 scroll-animate">
              <div className="text-center process-step">
                <div className="process-number">
                  <span>1</span>
                </div>
                <h5 className="fw-bold mb-3">Discovery</h5>
                <p className="text-muted">
                  We understand your needs, goals, and challenges through
                  detailed consultation and requirement analysis.
                </p>
                <div className="mt-3">
                  <i className="bi bi-search text-primary fs-4"></i>
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-md-6 mb-4 scroll-animate" style={{ animationDelay: '0.2s' }}>
              <div className="text-center process-step">
                <div className="process-number">
                  <span>2</span>
                </div>
                <h5 className="fw-bold mb-3">Planning</h5>
                <p className="text-muted">
                  We create a detailed project plan with timelines,
                  milestones, and resource allocation for optimal results.
                </p>
                <div className="mt-3">
                  <i className="bi bi-calendar-check text-primary fs-4"></i>
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-md-6 mb-4 scroll-animate" style={{ animationDelay: '0.4s' }}>
              <div className="text-center process-step">
                <div className="process-number">
                  <span>3</span>
                </div>
                <h5 className="fw-bold mb-3">Development</h5>
                <p className="text-muted">
                  Our expert team builds your solution using best practices,
                  latest technologies, and rigorous quality standards.
                </p>
                <div className="mt-3">
                  <i className="bi bi-code-slash text-primary fs-4"></i>
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-md-6 mb-4 scroll-animate" style={{ animationDelay: '0.6s' }}>
              <div className="text-center process-step">
                <div className="process-number">
                  <span>4</span>
                </div>
                <h5 className="fw-bold mb-3">Delivery</h5>
                <p className="text-muted">
                  We deploy your solution, provide training, and offer
                  ongoing support to ensure your success.
                </p>
                <div className="mt-3">
                  <i className="bi bi-rocket-takeoff text-primary fs-4"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technologies We Use */}
      <section className="py-5 bg-light bg-pattern">
        <div className="container">
          <div className="row">
            <div className="col-12 text-center mb-5 scroll-animate">
              <h2 className="section-title display-5 fw-bold">Technologies We Use</h2>
              <p className="lead text-muted">
                Cutting-edge tools and frameworks for modern solutions
              </p>
            </div>
          </div>

          <div className="row">
            <div className="col-lg-3 col-md-6 mb-4 scroll-animate">
              <div className="card service-card text-center">
                <div className="card-body p-4">
                  <i className="bi bi-code-slash display-4 text-primary mb-3"></i>
                  <h5 className="fw-bold">Frontend</h5>
                  <div className="mt-3">
                    <span className="badge bg-light text-dark me-1 mb-2">React</span>
                    <span className="badge bg-light text-dark me-1 mb-2">Bootstrap</span>
                    <span className="badge bg-light text-dark me-1 mb-2">Angular</span>
                    <span className="badge bg-light text-dark mb-2">TypeScript</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-md-6 mb-4 scroll-animate" style={{ animationDelay: '0.2s' }}>
              <div className="card service-card text-center">
                <div className="card-body p-4">
                  <i className="bi bi-server display-4 text-success mb-3"></i>
                  <h5 className="fw-bold">Backend</h5>
                  <div className="mt-3">
                    <span className="badge bg-light text-dark me-1 mb-2">Node.js</span>
                    <span className="badge bg-light text-dark me-1 mb-2">Python</span>
                    <span className="badge bg-light text-dark me-1 mb-2">Java</span>
                    <span className="badge bg-light text-dark mb-2">PHP</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-md-6 mb-4 scroll-animate" style={{ animationDelay: '0.4s' }}>
              <div className="card service-card text-center">
                <div className="card-body p-4">
                  <i className="bi bi-database display-4 text-warning mb-3"></i>
                  <h5 className="fw-bold">Database</h5>
                  <div className="mt-3">
                    <span className="badge bg-light text-dark me-1 mb-2">MongoDB</span>
                    <span className="badge bg-light text-dark me-1 mb-2">PostgreSQL</span>
                    <span className="badge bg-light text-dark me-1 mb-2">MySQL</span>
                    <span className="badge bg-light text-dark mb-2">Redis</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-md-6 mb-4 scroll-animate" style={{ animationDelay: '0.6s' }}>
              <div className="card service-card text-center">
                <div className="card-body p-4">
                  <i className="bi bi-cloud display-4 text-info mb-3"></i>
                  <h5 className="fw-bold">Cloud</h5>
                  <div className="mt-3">
                    <span className="badge bg-light text-dark me-1 mb-2">AWS</span>
                    <span className="badge bg-light text-dark me-1 mb-2">Azure</span>
                    <span className="badge bg-light text-dark me-1 mb-2">GCP</span>
                    <span className="badge bg-light text-dark mb-2">Docker</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-5 bg-primary text-white">
        <div className="container text-center scroll-animate">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <h2 className="display-5 fw-bold mb-4">Ready to Get Started?</h2>
              <p className="lead mb-5">
                Let's discuss your project and find the perfect solution for your needs
              </p>
              <div className="d-flex justify-content-center gap-3 flex-wrap">
                <Link to="/contact" className="btn btn-light btn-lg">
                  <i className="bi bi-chat-dots me-2"></i>
                  Get a Quote
                </Link>
                <a href="https://mail.google.com/mail/u/0/?tab=rm&ogbl#inbox?compose=CllgCKCDkjzZJDQnbGQTBsNbmGWjhtrRQlxsJLrPqDJLTwwTjJGbHlqrzszQdQTrxhxscKjnpvq" className="btn btn-primary btn-lg">
                  <i className="bi bi-envelope me-2"></i>
                  Email Us
                </a>
                <a href="tel:+919156333691" className="btn btn-success btn-lg">
                  <i className="bi bi-telephone me-2"></i>
                  Call Now
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;