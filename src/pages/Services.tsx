import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

const Services: React.FC = () => {
  useEffect(() => {
    // Add scroll animation
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px',
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate');
        }
      });
    }, observerOptions);

    const animateElements = document.querySelectorAll('.scroll-animate');
    animateElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="service-page-dark">
      {/* EdTech Solutions */}
      <section className="py-5">
        <div className="container">
          <div className="row mb-5">
            <div className="col-12 text-center scroll-animate">
              <h2 className="section-title display-5 fw-bold text-white">
                <i className="bi bi-mortarboard me-3"
                   style={{ fontSize: '2.5rem', color: '#282ea0ff' }}></i>
                TechEd Solutions
              </h2>
              <p className="lead text-light">
                Transform education with our innovative technology solutions
              </p>
            </div>
          </div>

          <div className="row">
            {/* Card 1 */}
            <div className="col-lg-4 mb-4 scroll-animate">
              <div className="card service-card h-100 border-0 shadow">
                <div className="card-body p-4 text-center">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-purple-500 to-indigo-500 flex items-center justify-center">
                    <i className="bi bi-laptop" style={{ fontSize: '2.5rem', color: '#282ea0ff' }}></i>
                  </div>
                  <h5 className="card-title fw-bold mb-3 text-white">Technical Workshops & Expert-Led Seminars</h5>
                  <p className="card-text text-light mb-4">
                    Interactive workshops featuring hands-on seminars focused on real-world tech skills and emerging technologies for students and professionals.
                  </p>
                  <ul className="list-unstyled text-start mb-4 text-light">
                    <li className="mb-2 position-relative ps-4">
                      <span className="position-absolute" style={{ left: '0', color: '#282ea0ff' }}>•</span>
                      Sessions for professionals
                    </li>
                    <li className="mb-2 position-relative ps-4">
                      <span className="position-absolute" style={{ left: '0', color: '#282ea0ff' }}>•</span>
                      Using latest tech
                    </li>
                    <li className="position-relative ps-4">
                      <span className="position-absolute" style={{ left: '0', color: '#282ea0ff' }}>•</span>
                      Custom academic content delivery
                    </li>
                  </ul>
                  <div className="mt-auto">
                    <span className="badge bg-purple-600 me-1 mb-2">AI & ML</span>
                    <span className="badge bg-indigo-600 me-1 mb-2">Flutter</span>
                    <span className="badge bg-indigo-600 mb-2">React.js</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="col-lg-4 mb-4 scroll-animate" style={{ animationDelay: '0.2s' }}>
              <div className="card service-card h-100 border-0 shadow">
                <div className="card-body p-4 text-center">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-purple-500 to-indigo-500 flex items-center justify-center">
                    <i className="bi bi-person-workspace" style={{ fontSize: '2.5rem', color: '#282ea0ff' }}></i>
                  </div>
                  <h5 className="card-title fw-bold mb-3 text-white">Personal Project Guidance</h5>
                  <p className="card-text text-light mb-4">
                    Personalized support for academic projects — including mentorship, coding help and documentation.
                  </p>
                  <ul className="list-unstyled text-start mb-4 text-light">
                    <li className="mb-2 position-relative ps-4">
                      <span className="position-absolute" style={{ left: '0', color: '#282ea0ff' }}>•</span>
                      One-on-one mentorship
                    </li>
                    <li className="mb-2 position-relative ps-4">
                      <span className="position-absolute" style={{ left: '0', color: '#282ea0ff' }}>•</span>
                      Technical implementation support
                    </li>
                    <li className="position-relative ps-4">
                      <span className="position-absolute" style={{ left: '0', color: '#282ea0ff' }}>•</span>
                      Project report & documentation help
                    </li>
                  </ul>
                  <div className="mt-auto">
                    <span className="badge bg-purple-600 me-1 mb-2">Implementation</span>
                    <span className="badge bg-indigo-600 me-1 mb-2">Mentorship</span>
                    <span className="badge bg-indigo-600 mb-2">Documentation</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 3 */}
            <div className="col-lg-4 mb-4 scroll-animate" style={{ animationDelay: '0.4s' }}>
              <div className="card service-card h-100 border-0 shadow">
                <div className="card-body p-4 text-center">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-purple-500 to-indigo-500 flex items-center justify-center">
                    <i className="bi bi-gear" style={{ fontSize: '2.5rem', color: '#282ea0ff' }}></i>
                  </div>
                  <h5 className="card-title fw-bold mb-3 text-white">Hands-On Skill Development Programs</h5>
                  <p className="card-text text-light mb-4">
                    Hands-on tech learning through interactive sessions, real-time guidance and practical project work for immersive learning.
                  </p>
                  <ul className="list-unstyled text-start mb-4 text-light">
                    <li className="mb-2 position-relative ps-4">
                      <span className="position-absolute" style={{ left: '0', color: '#282ea0ff' }}>•</span>
                      Real-world project-based learning
                    </li>
                    <li className="mb-2 position-relative ps-4">
                      <span className="position-absolute" style={{ left: '0', color: '#282ea0ff' }}>•</span>
                      Live coding & test setup
                    </li>
                    <li className="position-relative ps-4">
                      <span className="position-absolute" style={{ left: '0', color: '#282ea0ff' }}>•</span>
                      Industry-relevant skill development
                    </li>
                  </ul>
                  <div className="mt-auto">
                    <span className="badge bg-purple-600 me-1 mb-2">Workshops</span>
                    <span className="badge bg-indigo-600 me-1 mb-2">Mentorship</span>
                    <span className="badge bg-indigo-600 mb-2">Course</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* IT Services - Updated Background */}
     
      <section className="py-5 bg-light bg-pattern text-dark">
        <div className="container bg-light">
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
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body p-4">
                  <div className="text-center mb-3">
                    <i className="fas fa-globe fa-2x" style={{ color: '#3c31d1ff' }}></i>
                  </div>
                  <h5 className="card-title fw-bold mb-3 text-dark text-center">Website & App Development</h5>
                  <p className="card-text text-muted mb-4">
                    Modern, responsive websites and mobile applications built with cutting-edge technologies, optimized for performance, security, and user experience.
                  </p>
                  <div className="mb-4">
                    <h6 className="text-dark fw-bold mb-2 text-center">Frontend | Backend | Mobile</h6>
                  </div>
                  <div className="mt-auto text-center">
                    <span className="badge bg-primary text-white me-1 mb-2">Firebase</span>
                    <span className="badge bg-primary text-white me-1 mb-2">Kotlin</span>
                    <span className="badge bg-primary text-white mb-2">MERN</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-4 mb-4 scroll-animate" style={{ animationDelay: '0.2s' }}>
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body p-4">
                  <div className="text-center mb-3">
                    <i className="fas fa-database fa-2x" style={{ color: '#3c31d1ff' }}></i>
                  </div>
                  <h5 className="card-title fw-bold mb-3 text-dark text-center">Software Solutions</h5>
                  <p className="card-text text-muted mb-4">
                    Custom software solutions built to streamline business operations, automate workflows, and solve specific business problems - from concept to deployment.
                  </p>
                  <div className="mt-auto text-center">
                    <span className="badge bg-primary text-white me-1 mb-2">Java</span>
                    <span className="badge bg-primary text-white me-1 mb-2">Spring Boot</span>
                    <span className="badge bg-primary text-white mb-2">PostgreSQL</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-4 mb-4 scroll-animate" style={{ animationDelay: '0.4s' }}>
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body p-4">
                  <div className="text-center mb-3">
                    <i className="bi bi-search" style={{ fontSize: '2rem', color: '#3c31d1ff' }}></i>
                  </div>
                  <h5 className="card-title fw-bold mb-3 text-dark text-center">Tech Consulting & Digital Transformation</h5>
                  <p className="card-text text-muted mb-4">
                    Strategic technology consulting to help your business adapt to changing landscapes and stay ahead of technological transformations, and technology adoption.
                  </p>
                  <div className="mb-3">
                    <h6 className="text-dark fw-bold mb-2 text-center">SOL Security Strategy</h6>
                  </div>
                  <div className="mt-auto text-center">
                    <span className="badge bg-primary text-white me-1 mb-2">AWS</span>
                    <span className="badge bg-primary text-white me-1 mb-2">Azure</span>
                    <span className="badge bg-primary text-white mb-2">DevOps</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Process */}
      <section className="py-5 bg-dark">
        <div className="container">
          <div className="row">
            <div className="col-12 text-center mb-5 scroll-animate">
              <h2 className="section-title display-5 fw-bold text-white">Our Service Process</h2>
              <p className="lead text-light">
                How we deliver exceptional results for our clients
              </p>
            </div>
          </div>

          <div className="row">
            <div className="col-lg-3 col-md-6 mb-4 scroll-animate">
              <div className="text-center process-step">
                <div className="process-number mb-4">
                  <span className="d-flex align-items-center justify-content-center mx-auto rounded-circle"
                    style={{ width: '60px', height: '60px', background: 'linear-gradient(to right, #2a1b8aff, #4D5BFA)', fontSize: '1.5rem', color: 'white' }}>
                    1
                  </span>
                </div>
                <h5 className="fw-bold mb-3 text-white">Discovery</h5>
                <p className="text-light">
                  We understand your needs, goals and challenges to create targeted solutions and requirements.
                </p>
                <div className="mt-3">
                  <i className="bi bi-search text-primary fs-4"></i>
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-md-6 mb-4 scroll-animate" style={{ animationDelay: '0.2s' }}>
              <div className="text-center process-step">
                <div className="process-number mb-4">
                  <span className="d-flex align-items-center justify-content-center mx-auto rounded-circle"
                    style={{ width: '60px', height: '60px', background: 'linear-gradient(to right, #2a1b8aff, #4D5BFA)', fontSize: '1.5rem', color: 'white', fontWeight: 'bold' }}>
                    2
                  </span>
                </div>
                <h5 className="fw-bold mb-3 text-white">Planning</h5>
                <p className="text-light">
                  We create a detailed project plan with timelines, priorities and clear milestones — ensuring success.
                </p>
                <div className="mt-3">
                  <i className="bi bi-calendar-check text-primary fs-4"></i>
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-md-6 mb-4 scroll-animate" style={{ animationDelay: '0.4s' }}>
              <div className="text-center process-step">
                <div className="process-number mb-4">
                  <span className="d-flex align-items-center justify-content-center mx-auto rounded-circle"
                    style={{ width: '60px', height: '60px', background: 'linear-gradient(to right, #2a1b8aff, #4D5BFA)', fontSize: '1.5rem', color: 'white', fontWeight: 'bold' }}>
                    3
                  </span>
                </div>
                <h5 className="fw-bold mb-3 text-white">Development</h5>
                <p className="text-light">
                  Our expert team builds your solution using cutting-edge technologies and rigorous quality standards.
                </p>
                <div className="mt-3">
                  <i className="bi bi-code-slash text-primary fs-4"></i>
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-md-6 mb-4 scroll-animate" style={{ animationDelay: '0.6s' }}>
              <div className="text-center process-step">
                <div className="process-number mb-4">
                  <span className="d-flex align-items-center justify-content-center mx-auto rounded-circle"
                    style={{ width: '60px', height: '60px', background: 'linear-gradient(to right, #2a1b8aff, #4D5BFA)', fontSize: '1.5rem', color: 'white', fontWeight: 'bold' }}>
                    4
                  </span>
                </div>
                <h5 className="fw-bold mb-3 text-white">Delivery</h5>
                <p className="text-light">
                  We deploy your solution, provide training and offer ongoing support to ensure success.
                </p>
                <div className="mt-3">
                  <i className="bi bi-rocket-takeoff text-primary fs-4"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technologies We Use - Updated Background */}
      <section className="py-5" style={{ backgroundColor: '#f8f9fa' }}>
        <div className="container">
          <div className="row">
            <div className="col-12 text-center mb-5 scroll-animate">
              <h2 className="section-title display-5 fw-bold text-dark">Technologies We Use</h2>
              <p className="lead text-muted">
                Cutting-edge tools and frameworks for modern solutions
              </p>
            </div>
          </div>

          <div className="row">
            <div className="col-lg-3 col-md-6 mb-4 scroll-animate">
              <div className="card border-0 shadow-sm text-center h-100">
                <div className="card-body p-4">
                  <i className="bi bi-code-slash display-4 text-primary mb-3"></i>
                  <h5 className="fw-bold text-dark">Frontend</h5>
                  <div className="mt-3">
                    <span className="badge bg-primary text-white d-block mb-2">React</span>
                    <span className="badge bg-primary text-white d-block mb-2">JavaScript</span>
                    <span className="badge bg-primary text-white d-block mb-2">Bootstrap</span>
                    <span className="badge bg-primary text-white d-block">Angular</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-md-6 mb-4 scroll-animate" style={{ animationDelay: '0.2s' }}>
              <div className="card border-0 shadow-sm text-center h-100">
                <div className="card-body p-4">
                  <i className="bi bi-server display-4 text-success mb-3"></i>
                  <h5 className="fw-bold text-dark">Backend</h5>
                  <div className="mt-3">
                    <span className="badge bg-success text-white d-block mb-2">Node.js</span>
                    <span className="badge bg-success text-white d-block mb-2">Python</span>
                    <span className="badge bg-success text-white d-block mb-2">Java</span>
                    <span className="badge bg-success text-white d-block">PHP</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-md-6 mb-4 scroll-animate" style={{ animationDelay: '0.4s' }}>
              <div className="card border-0 shadow-sm text-center h-100">
                <div className="card-body p-4">
                  <i className="bi bi-database display-4 text-warning mb-3"></i>
                  <h5 className="fw-bold text-dark">Database</h5>
                  <div className="mt-3">
                    <span className="badge bg-warning text-dark d-block mb-2">MongoDB</span>
                    <span className="badge bg-warning text-dark d-block mb-2">PostgreSQL</span>
                    <span className="badge bg-warning text-dark d-block">MySQL</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-md-6 mb-4 scroll-animate" style={{ animationDelay: '0.6s' }}>
              <div className="card border-0 shadow-sm text-center h-100">
                <div className="card-body p-4">
                  <i className="bi bi-cloud display-4 text-info mb-3"></i>
                  <h5 className="fw-bold text-dark">Cloud & DevOps</h5>
                  <div className="mt-3">
                    <span className="badge bg-info text-white d-block mb-2">AWS</span>
                    <span className="badge bg-info text-white d-block mb-2">Azure</span>
                    <span className="badge bg-info text-white d-block mb-2">GCP</span>
                    <span className="badge bg-info text-white d-block">Docker</span>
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
                <a
                  href="mailto:maksvisionofficial@gmail.com"
                  className="btn btn-outline-light btn-lg"
                >
                  <i className="bi bi-envelope me-2"></i>
                  Email Us
                </a>
                <a href="tel:+919165533691" className="btn btn-success btn-lg">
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