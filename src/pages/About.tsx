import React, { useEffect } from 'react';

const About: React.FC = () => {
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
      {/* About Header */}
      <section className="py-5 bg-primary text-white">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8 text-center animate-slide-in-top">
              <h1 className="display-3 fw-bold mb-4">About Maksvision</h1>
              <p className="lead">
                Empowering Education & Technology Since Day One
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-5">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 scroll-animate">
              <h2 className="section-title display-5 fw-bold">Our Story</h2>
              <p className="text-muted mb-4 fs-5">
                MaksVision Edutech & IT Services was founded to bridge the gap between traditional education and modern technology. Our aim is to make technical knowledge practical and accessible for students and businesses.

              </p>
              <p className="text-muted fs-5">
                With a dedicated team and strong commitment to quality, we deliver industry-standard projects and IT solutions that create real value. We guide students in their academic projects and support organisations with effective technology services.

                We aspire to be a trusted partner for educational institutions and businesses by providing impactful solutions, continuous mentorship, and innovative services for a better tomorrow.
              </p>
              <div className="mt-4">
                <div className="row">
                  <div className="col-6">
                    <div className="d-flex align-items-center mb-3">
                      <i className="bi bi-check-circle-fill text-success me-3 fs-4"></i>
                      <span className="fw-semibold">Expert Team</span>
                    </div>
                    <div className="d-flex align-items-center mb-3">
                      <i className="bi bi-check-circle-fill text-success me-3 fs-4"></i>
                      <span className="fw-semibold">Quality Focus</span>
                    </div>
                  </div>
                  <div className="col-6">
                    <div className="d-flex align-items-center mb-3">
                      <i className="bi bi-check-circle-fill text-success me-3 fs-4"></i>
                      <span className="fw-semibold">Growth Oriented</span>
                    </div>
                    <div className="d-flex align-items-center mb-3">
                      <i className="bi bi-check-circle-fill text-success me-3 fs-4"></i>
                      <span className="fw-semibold">Client Focused</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6 text-center scroll-animate" style={{ animationDelay: '0.2s' }}>
              <div className="about-icons">
                <div className="row">
                  <div className="col-4 mb-4">
                    <div className="animate-float">
                      <i className="bi bi-people display-3 text-primary mb-3"></i>
                      <h6 className="fw-bold">Expert Team</h6>
                    </div>
                  </div>
                  <div className="col-4 mb-4">
                    <div className="animate-float" style={{ animationDelay: '1s' }}>
                      <i className="bi bi-award display-3 text-primary mb-3"></i>
                      <h6 className="fw-bold">Quality Focus</h6>
                    </div>
                  </div>
                  <div className="col-4 mb-4">
                    <div className="animate-float" style={{ animationDelay: '2s' }}>
                      <i className="bi bi-graph-up display-3 text-primary mb-3"></i>
                      <h6 className="fw-bold">Growth Oriented</h6>
                    </div>
                  </div>
                  <div className="col-4 mb-4">
                    <div className="animate-pulse">
                      <i className="bi bi-lightbulb display-3 text-warning mb-3"></i>
                      <h6 className="fw-bold">Innovation</h6>
                    </div>
                  </div>
                  <div className="col-4 mb-4">
                    <div className="animate-pulse" style={{ animationDelay: '0.5s' }}>
                      <i className="bi bi-shield-check display-3 text-success mb-3"></i>
                      <h6 className="fw-bold">Reliability</h6>
                    </div>
                  </div>
                  <div className="col-4 mb-4">
                    <div className="animate-pulse" style={{ animationDelay: '1s' }}>
                      <i className="bi bi-heart display-3 text-danger mb-3"></i>
                      <h6 className="fw-bold">Passion</h6>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-5 bg-light bg-pattern">
        <div className="container">
          <div className="row">
            <div className="col-lg-6 mb-4 scroll-animate">
              <div className="card service-card h-100 border-0">
                <div className="card-body p-5 text-center">
                  <div className="mb-4">
                    <i className="bi bi-bullseye display-3 text-primary"></i>
                  </div>
                  <h3 className="card-title fw-bold mb-4">Our Mission</h3>
                  <p className="card-text text-muted fs-5">
                    To empower students, institutions, and businesses with practical and innovative technology solutions that enhance learning, improve efficiency, and drive growth. We are committed to making quality education and IT services accessible for a better tomorrow.
                  </p>
                  <div className="mt-4">
                    <span className="badge bg-primary me-2 p-2">Education First</span>
                    <span className="badge bg-primary me-2 p-2">Innovation Driven</span>
                    <span className="badge bg-primary p-2">Growth Focused</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-6 mb-4 scroll-animate" style={{ animationDelay: '0.2s' }}>
              <div className="card service-card h-100 border-0">
                <div className="card-body p-5 text-center">
                  <div className="mb-4">
                    <i className="bi bi-eye display-3 text-primary"></i>
                  </div>
                  <h3 className="card-title fw-bold mb-4">Our Vision</h3>
                  <p className="card-text text-muted fs-5">
                    To be India’s most trusted Edutech and IT solutions provider, known for innovation, reliability, and client-focused services. We envision a future where technology seamlessly integrates with education for limitless opportunities.
                  </p>
                  <div className="mt-5">
                    <span className="badge bg-success me-2 p-2">Global Leader</span>
                    <span className="badge bg-success me-2 p-2">Tech Pioneer</span>
                    <span className="badge bg-success p-2">Future Ready</span>
                  </div>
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
              <p className="lead text-muted">
                Three core principles that set us apart
              </p>
            </div>
          </div>

          <div className="row">
            <div className="col-lg-4 mb-4 scroll-animate">
              <div className="card service-card h-100 text-center">
                <div className="card-body p-5">
                  <i className="bi bi-currency-dollar display-3 text-success mb-4"></i>
                  <h4 className="card-title fw-bold mb-3">Affordable</h4>
                  <p className="card-text text-muted mb-4">
                    Quality solutions at fair prices, ensuring maximum value without compromising functionality.

                  </p>
                  <ul className="list-unstyled text-start">
                    <li className="mb-2">
                      <i className="bi bi-check-circle text-success me-2"></i>
                      Transparent pricing
                    </li>
                    <li className="mb-2">
                      <i className="bi bi-check-circle text-success me-2"></i>
                      No hidden costs
                    </li>
                    <li className="mb-2">
                      <i className="bi bi-check-circle text-success me-2"></i>
                      Flexible payment options
                    </li>
                    <li className="mb-2">
                      <i className="bi bi-check-circle text-success me-2"></i>
                      Value for money
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="col-lg-4 mb-4 scroll-animate" style={{ animationDelay: '0.2s' }}>
              <div className="card service-card h-100 text-center">
                <div className="card-body p-5">
                  <i className="bi bi-lightbulb display-3 text-warning mb-4"></i>
                  <h4 className="card-title fw-bold mb-3">Innovative</h4>
                  <p className="card-text text-muted mb-4">
                    We stay ahead with the latest technologies to solve real-world problems creatively.

                  </p>
                  <ul className="list-unstyled text-start">
                    <li className="mb-2">
                      <i className="bi bi-check-circle text-warning me-2"></i>
                      Latest technologies
                    </li>
                    <li className="mb-2">
                      <i className="bi bi-check-circle text-warning me-2"></i>
                      Creative problem-solving
                    </li>
                    <li className="mb-2">
                      <i className="bi bi-check-circle text-warning me-2"></i>
                      Future-ready solutions
                    </li>
                    <li className="mb-2">
                      <i className="bi bi-check-circle text-warning me-2"></i>
                      Continuous learning
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="col-lg-4 mb-4 scroll-animate" style={{ animationDelay: '0.4s' }}>
              <div className="card service-card h-100 text-center">
                <div className="card-body p-5">
                  <i className="bi bi-arrows-expand display-3 text-info mb-4"></i>
                  <h4 className="card-title fw-bold mb-3">Scalable</h4>
                  <p className="card-text text-muted mb-4">
                    Our solutions grow with your needs, from startups to large enterprises.

                  </p>
                  <ul className="list-unstyled text-start">
                    <li className="mb-2">
                      <i className="bi bi-check-circle text-info me-2"></i>
                      Modular architecture
                    </li>
                    <li className="mb-2">
                      <i className="bi bi-check-circle text-info me-2"></i>
                      Easy upgrades
                    </li>
                    <li className="mb-2">
                      <i className="bi bi-check-circle text-info me-2"></i>
                      Performance optimization
                    </li>
                    <li className="mb-2">
                      <i className="bi bi-check-circle text-info me-2"></i>
                      Future-proof design
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-5 bg-primary text-white">
        <div className="container">
          <div className="row">
            <div className="col-12 text-center mb-5 scroll-animate">
              <h2 className="display-5 fw-bold mb-4">Our Values</h2>
              <p className="lead">
                The principles that guide our work and relationships
              </p>
            </div>
          </div>

          <div className="row">
            <div className="col-md-3 mb-4 text-center scroll-animate">
              <div className="animate-float">
                <i className="bi bi-shield-check display-4 mb-3"></i>
                <h5 className="fw-bold">Integrity</h5>
                <p>Honest, transparent, and ethical in all our dealings</p>
              </div>
            </div>
            <div className="col-md-3 mb-4 text-center scroll-animate" style={{ animationDelay: '0.1s' }}>
              <div className="animate-float" style={{ animationDelay: '1s' }}>
                <i className="bi bi-heart display-4 mb-3"></i>
                <h5 className="fw-bold">Passion</h5>
                <p>Genuinely passionate about technology and education</p>
              </div>
            </div>
            <div className="col-md-3 mb-4 text-center scroll-animate" style={{ animationDelay: '0.2s' }}>
              <div className="animate-float" style={{ animationDelay: '2s' }}>
                <i className="bi bi-trophy display-4 mb-3"></i>
                <h5 className="fw-bold">Excellence</h5>
                <p>Committed to delivering the highest quality results</p>
              </div>
            </div>
            <div className="col-md-3 mb-4 text-center scroll-animate" style={{ animationDelay: '0.3s' }}>
              <div className="animate-float" style={{ animationDelay: '3s' }}>
                <i className="bi bi-people display-4 mb-3"></i>
                <h5 className="fw-bold">Collaboration</h5>
                <p>Working together to achieve common goals</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-5 bg-light bg-pattern">
        <div className="container">
          <div className="row">
            <div className="col-12 text-center mb-5 scroll-animate">
              <h2 className="section-title display-5 fw-bold">Meet Our Team</h2>
              <p className="lead text-muted">
                Passionate professionals dedicated to your success
              </p>
            </div>
          </div>

          <div className="row justify-content-center">
            <div className="col-lg-4 col-md-6 mb-4 scroll-animate">
              <div className="card service-card text-center">
                <div className="card-body p-4">
                  <div className="mb-3">
                    <div className="rounded-circle bg-primary d-inline-flex align-items-center justify-content-center" style={{ width: '80px', height: '80px' }}>
                      <i className="bi bi-person-fill text-white fs-2"></i>
                    </div>
                  </div>
                  <h5 className="fw-bold">Development Team</h5>
                  <p className="text-muted">Expert developers and designers</p>
                  <div className="mt-3">
                    <span className="badge bg-light text-dark me-1">MERN</span>
                    <span className="badge bg-light text-dark me-1">AI & ML</span>
                    <span className="badge bg-light text-dark">Android</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-4 col-md-6 mb-4 scroll-animate" style={{ animationDelay: '0.2s' }}>
              <div className="card service-card text-center">
                <div className="card-body p-4">
                  <div className="mb-3">
                    <div className="rounded-circle bg-success d-inline-flex align-items-center justify-content-center" style={{ width: '80px', height: '80px' }}>
                      <i className="bi bi-headset text-white fs-2"></i>
                    </div>
                  </div>
                  <h5 className="fw-bold">Support Team</h5>
                  <p className="text-muted">24/7 customer support specialists</p>
                  <div className="mt-3">
                    <span className="badge bg-light text-dark me-1">Support</span>
                    <span className="badge bg-light text-dark me-1">Training</span>
                    <span className="badge bg-light text-dark">Maintenance</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-4 col-md-6 mb-4 scroll-animate" style={{ animationDelay: '0.4s' }}>
              <div className="card service-card text-center">
                <div className="card-body p-4">
                  <div className="mb-3">
                    <div className="rounded-circle bg-warning d-inline-flex align-items-center justify-content-center" style={{ width: '80px', height: '80px' }}>
                      <i className="bi bi-lightbulb-fill text-white fs-2"></i>
                    </div>
                  </div>
                  <h5 className="fw-bold">Strategy Team</h5>
                  <p className="text-muted">Business analysts and consultants</p>
                  <div className="mt-3">
                    <span className="badge bg-light text-dark me-1">Strategy</span>
                    <span className="badge bg-light text-dark me-1">Analysis</span>
                    <span className="badge bg-light text-dark">Planning</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;