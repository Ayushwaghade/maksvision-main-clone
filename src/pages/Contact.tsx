import React, { useState, useEffect } from 'react';
import emailjs from '@emailjs/browser';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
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

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const { name, email, message } = formData;

    try {
      const serviceID = import.meta.env.VITE_SERVICE_ID_EMAILJS;
      const templateID = import.meta.env.VITE_TEMPLATE_ID_EMAILJS;
      const publicKey = import.meta.env.VITE_PUBLIC_KEY_EMAILJS;


      await emailjs.send(serviceID, templateID, {
        title: 'Contact Us',
        name,
        email,
        message
      }, publicKey);

      alert('Thank you for your message! We will get back to you soon.');
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      console.error('Email sending error:', error);
      alert('Failed to send message. Please try again later.');
    }

    setIsSubmitting(false);
  };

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
      {/* Contact Header */}
      <section className="py-5 bg-primary text-white">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8 text-center animate-slide-in-top">
              <h1 className="display-3 fw-bold mb-4">Contact Us</h1>
              <p className="lead">
                Get in touch with our team to discuss your project
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-5">
        <div className="container">
          <div className="row">
            {/* Contact Form */}
            <div className="col-lg-8 mb-5 scroll-animate">
              <div className="contact-form">
                <h3 className="fw-bold mb-4">
                  <i className="bi bi-send me-2 text-primary"></i>
                  Send us a Message
                </h3>
                <form onSubmit={handleSubmit}>
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label htmlFor="name" className="form-label fw-semibold">
                        Full Name <span className="text-danger">*</span>
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        placeholder="Enter your full name"
                      />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label htmlFor="email" className="form-label fw-semibold">
                        Email Address <span className="text-danger">*</span>
                      </label>
                      <input
                        type="email"
                        className="form-control"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        placeholder="Enter your email address"
                      />
                    </div>
                  </div>
                  <div className="mb-4">
                    <label htmlFor="message" className="form-label fw-semibold">
                      Message <span className="text-danger">*</span>
                    </label>
                    <textarea
                      className="form-control"
                      id="message"
                      name="message"
                      rows={6}
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      placeholder="Tell us about your project or requirements..."
                    ></textarea>
                  </div>
                  <button
                    type="submit"
                    className="btn btn-primary btn-lg"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <span className="loading-animation me-2"></span>
                        Sending...
                      </>
                    ) : (
                      <>
                        <i className="bi bi-send me-2"></i>
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>

            {/* Contact Information */}
            <div className="col-lg-4 scroll-animate" style={{ animationDelay: '0.2s' }}>
              <div className="card service-card border-0">
                <div className="card-body p-4">
                  <h4 className="card-title fw-bold mb-4">
                    <i className="bi bi-telephone-fill me-2 text-primary"></i>
                    Get in Touch
                  </h4>

                  <div className="contact-item mb-4">
                    <div className="d-flex align-items-start">
                      <div className="rounded-circle bg-primary bg-opacity-10 p-3 me-3">
                        <i className="bi bi-envelope text-primary fs-5"></i>
                      </div>
                      <div>
                        <h6 className="mb-1 fw-bold">Email</h6>
                        <p className="text-muted mb-0">
                          <a href="https://mail.google.com/mail/u/0/?tab=rm&ogbl#inbox?compose=CllgCKCDkjzZJDQnbGQTBsNbmGWjhtrRQlxsJLrPqDJLTwwTjJGbHlqrzszQdQTrxhxscKjnpvq" className="text-decoration-none">
                            maksvisionofficial@gmail.com
                          </a>
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="contact-item mb-4">
                    <div className="d-flex align-items-start">
                      <div className="rounded-circle bg-success bg-opacity-10 p-3 me-3">
                        <i className="bi bi-telephone text-success fs-5"></i>
                      </div>
                      <div>
                        <h6 className="mb-1 fw-bold">Phone</h6>
                        <p className="text-muted mb-0">
                          <a href="tel:+919156333691" className="text-decoration-none">
                            +91 9156333691
                          </a>
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="contact-item mb-4">
                    <div className="d-flex align-items-start">
                      <div className="rounded-circle bg-warning bg-opacity-10 p-3 me-3">
                        <i className="bi bi-geo-alt text-warning fs-5"></i>
                      </div>
                      <div>
                        <h6 className="mb-1 fw-bold">Office</h6>
                        <p className="text-muted mb-0">
                          Khamgaon, Maharashtra, India
                        </p>
                      </div>
                    </div>
                  </div>



                  <hr />

                  <div className="social-links">
                    <h6 className="mb-3 fw-bold">Connect with Us</h6>
                    <div className="d-flex gap-1">
                      <a href="https://www.linkedin.com/company/maskvision-edutech-it-servises" className="text-decoration-none">
                        <i className="bi bi-linkedin fs-4"></i>
                      </a>
                      <a href="https://mail.google.com/mail/u/0/?tab=rm&ogbl#inbox?compose=CllgCKCDkjzZJDQnbGQTBsNbmGWjhtrRQlxsJLrPqDJLTwwTjJGbHlqrzszQdQTrxhxscKjnpvq" className="text-decoration-none">
                        <i className="bi bi-envelope-fill fs-5"></i>
                      </a>
                      <a href="https://www.instagram.com/maksvisionofficial/profilecard/?igsh=NzY4M3Eya2syZ3Q0" className="text-decoration-none">
                        <i className="bi bi-instagram fs-5"></i>
                      </a>
                      <a href="https://wa.me/919156333691"
                        target="_blank"
                        rel="noopener noreferrer" className="text-decoration-none">
                        <i className="bi bi-whatsapp fs-5"></i>
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* WhatsApp Button */}
              <div className="mt-4">
                <a
                  href="https://wa.me/919156333691"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-success btn-lg w-100"
                >
                  <i className="bi bi-whatsapp me-2"></i>
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-5 bg-light bg-pattern">
        <div className="container">
          <div className="row">
            <div className="col-12 text-center mb-5 scroll-animate">
              <h2 className="section-title display-5 fw-bold">Frequently Asked Questions</h2>
              <p className="lead text-muted">Common questions about our services</p>
            </div>
          </div>

          <div className="row justify-content-center">
            <div className="col-lg-10">
              <div className="accordion" id="faqAccordion">
                <div className="accordion-item border-0 mb-3 scroll-animate">
                  <h2 className="accordion-header">
                    <button
                      className="accordion-button fw-semibold"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#faq1"
                    >
                      <i className="bi bi-clock me-2 text-primary"></i>
                      How long does it take to complete a project?
                    </button>
                  </h2>
                  <div id="faq1" className="accordion-collapse collapse show" data-bs-parent="#faqAccordion">
                    <div className="accordion-body">
                      Project timelines vary based on complexity and requirements. Typically, small projects take 1-2 weeks, while advanced solutions or full scale systems can take 4-8 weeks. We always discuss and finalise timelines before starting.
                    </div>
                  </div>
                </div>

                <div className="accordion-item border-0 mb-3 scroll-animate" style={{ animationDelay: '0.1s' }}>
                  <h2 className="accordion-header">
                    <button
                      className="accordion-button collapsed fw-semibold"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#faq2"
                    >
                      <i className="bi bi-headset me-2 text-success"></i>
                      Do you provide ongoing support after project completion?
                    </button>
                  </h2>
                  <div id="faq2" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                    <div className="accordion-body">
                      Yes, we offer full post-project support and maintenance packages to ensure smooth performance, resolve issues, and implement future updates as needed.
                    </div>
                  </div>
                </div>

                <div className="accordion-item border-0 mb-3 scroll-animate" style={{ animationDelay: '0.2s' }}>
                  <h2 className="accordion-header">
                    <button
                      className="accordion-button collapsed fw-semibold"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#faq3"
                    >
                      <i className="bi bi-code-slash me-2 text-warning"></i>
                      What technologies do you work with?
                    </button>
                  </h2>
                  <div id="faq3" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                    <div className="accordion-body">
                      We work with a wide range of modern technologies, including:
                      Web: HTML, CSS, JavaScript, React, Node.js, PHP,etc...
                      Mobile: Flutter, Android (Java/Kotlin).
                      Data & AI: Python, TensorFlow, Machine Learning frameworks.
                      Cloud & DevOps: AWS, Firebase, GitHub Actions, CI/CD tools.
                    </div>
                  </div>
                </div>

                <div className="accordion-item border-0 mb-3 scroll-animate" style={{ animationDelay: '0.3s' }}>
                  <h2 className="accordion-header">
                    <button
                      className="accordion-button collapsed fw-semibold"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#faq4"
                    >
                      <i className="bi bi-people me-2 text-info"></i>
                      Can you work with our existing team?
                    </button>
                  </h2>
                  <div id="faq4" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                    <div className="accordion-body">
                      Absolutely. We collaborate seamlessly with in-house teams to integrate solutions, share expertise, and ensure project success aligned with your goals.
                    </div>
                  </div>
                </div>

                <div className="accordion-item border-0 mb-3 scroll-animate" style={{ animationDelay: '0.4s' }}>
                  <h2 className="accordion-header">
                    <button
                      className="accordion-button collapsed fw-semibold"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#faq5"
                    >
                      <i className="bi bi-currency-dollar me-2 text-danger"></i>
                      How do you handle pricing and payments?
                    </button>
                  </h2>
                  <div id="faq5" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                    <div className="accordion-body">
                      Our pricing is transparent and project-based. After understanding your requirements, we provide a clear quotation with no hidden costs. Payments are structured in milestones for your convenience and trust.
                    </div>
                  </div>
                </div>

                <div className="accordion-item border-0 mb-3 scroll-animate" style={{ animationDelay: '0.4s' }}>
                  <h2 className="accordion-header">
                    <button
                      className="accordion-button collapsed fw-semibold"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#faqCustomSolutions"
                    >
                      <i className="bi bi-lightbulb me-2 text-warning"></i>
                      Can you develop customised solutions for unique needs?
                    </button>
                  </h2>
                  <div id="faqCustomSolutions" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                    <div className="accordion-body">
                      Absolutely. We specialise in creating tailored solutions to meet your specific requirements and challenges.
                    </div>
                  </div>
                </div>

                <div className="accordion-item border-0 mb-3 scroll-animate" style={{ animationDelay: '0.4s' }}>
                  <h2 className="accordion-header">
                    <button
                      className="accordion-button collapsed fw-semibold"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#faqTraining"
                    >
                      <i className="bi bi-tools me-2 text-primary"></i>

                      Do you provide training for implemented solutions?
                    </button>
                  </h2>
                  <div id="faqTraining" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                    <div className="accordion-body">
                      Definitely. We offer detailed user training sessions and documentation so your team can confidently use and manage the solutions we develop.
                    </div>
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
              <h2 className="display-5 fw-bold mb-4">Ready to Start Your Project?</h2>
              <p className="lead mb-5">
                Let's discuss how we can help bring your vision to life with innovative technology solutions
              </p>
              <div className="d-flex justify-content-center gap-3 flex-wrap">
                <a href="https://mail.google.com/mail/u/0/?tab=rm&ogbl#inbox?compose=CllgCKCDkjzZJDQnbGQTBsNbmGWjhtrRQlxsJLrPqDJLTwwTjJGbHlqrzszQdQTrxhxscKjnpvq" className="btn btn-light btn-lg">
                  <i className="bi bi-envelope me-2"></i>
                  Email Us Now
                </a>
                <a href="tel:+919156333691" className="btn btn-primary btn-lg">
                  <i className="bi bi-telephone me-2"></i>
                  Call Us
                </a>
                <a href="https://wa.me/919156333691" target="_blank" rel="noopener noreferrer" className="btn btn-success btn-lg">
                  <i className="bi bi-whatsapp me-2"></i>
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;