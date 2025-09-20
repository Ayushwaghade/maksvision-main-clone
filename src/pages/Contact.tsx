import React from 'react';

// This component assumes Bootstrap 5 CSS and Bootstrap Icons are loaded in your main HTML file.
// For example, in your public/index.html:
// <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
// <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css">

const App = () => {
    
    // Custom styles to replicate the original design's colors and feel.
    const customStyles = `
        body {
            font-family: 'Inter', sans-serif; /* You would need to import this font if you haven't already */
        }
        .bg-brand-blue { background-color: #54A0FF !important; }
        .text-brand-blue { color: #54A0FF !important; }
        .btn-brand-blue {
            background-color: #54A0FF;
            color: #fff;
            border-color: #54A0FF;
        }
        .btn-brand-blue:hover {
            background-color: #4a91e5;
            border-color: #4a91e5;
        }

        .gradient-cta {
            background-image: linear-gradient(to right, #54A0FF, #8A42DB);
        }

        .bg-custom-dark { background-color: #111827 !important; }
        .accordion-item, .accordion-button, .accordion-body {
            background-color: #1f2937 !important;
            border: none !important;
            color: #fff !important;
        }
        .accordion-button:not(.collapsed) {
            box-shadow: none;
        }
        .accordion-button:focus {
            box-shadow: none;
        }
        .accordion-button::after {
            filter: brightness(0) invert(1);
        }
        .accordion-body {
             color: #d1d5db !important;
             padding-left: 3rem;
        }
        .faq-number {
            width: 2rem;
            height: 2rem;
            flex-shrink: 0;
            font-size: 0.875rem;
        }
        .social-icon {
            width: 40px;
            height: 40px;
            background-color: #6c757d;
            transition: background-color 0.2s ease;
        }
         .social-icon:hover {
            background-color: #495057;
        }
        .social-icon.whatsapp:hover {
            background-color: #25D366;
        }
        .social-icon svg {
            width: 20px;
            height: 20px;
        }
    `;

    return (
        <>
            <style>{customStyles}</style>
            <div className="min-vh-100">
                {/* Contact Section */}
                <section className="py-5">
                    <div className="container">
                        <div className="row g-5">
                            <div className="col-md-7">
                                <div className="card p-4 p-lg-5 border-0 shadow-lg h-100">
                                    <div className="card-body p-0">
                                        <div className="d-flex align-items-center mb-4">
                                            <i className="bi bi-chat-right-dots-fill fs-4 text-brand-blue me-3"></i>
                                            <h2 className="h4 fw-bold mb-0">Send us a Message</h2>
                                        </div>
                                        
                                        <form className="vstack gap-3">
                                            <div>
                                                <label className="form-label fw-medium small">Full Name <span className="text-danger">*</span></label>
                                                <input placeholder="Enter your full name" className="form-control" />
                                            </div>
                                            <div>
                                                <label className="form-label fw-medium small">Email Address <span className="text-danger">*</span></label>
                                                <input type="email" placeholder="Enter your email address" className="form-control" />
                                            </div>
                                            <div>
                                                <label className="form-label fw-medium small">Message <span className="text-danger">*</span></label>
                                                <textarea placeholder="Tell us about your project or requirements..." className="form-control" style={{minHeight: '120px'}}></textarea>
                                            </div>
                                            <button className="btn btn-brand-blue w-100 fw-semibold py-2">
                                                <i className="bi bi-send-fill me-2"></i> Send Message
                                            </button>
                                        </form>
                                    </div>
                                </div>
                            </div>

                            <div className="col-md-5">
                                <h2 className="h4 fw-bold mb-4">📞 Get in Touch</h2>
                                
                                <div className="vstack gap-4">
                                    <div className="d-flex align-items-start">
                                        <div className="bg-secondary text-white rounded-3 d-flex align-items-center justify-content-center me-3" style={{width: '48px', height: '48px'}}>
                                            <i className="bi bi-envelope-fill fs-5"></i>
                                        </div>
                                        <div>
                                            <h3 className="h6 fw-semibold mb-1">Email</h3>
                                            <p className="text-secondary mb-0">maksvisionofficial@gmail.com</p>
                                        </div>
                                    </div>
                                    <div className="d-flex align-items-start">
                                        <div className="bg-secondary text-white rounded-3 d-flex align-items-center justify-content-center me-3" style={{width: '48px', height: '48px'}}>
                                            <i className="bi bi-telephone-fill fs-5"></i>
                                        </div>
                                        <div>
                                            <h3 className="h6 fw-semibold mb-1">Phone</h3>
                                            <p className="text-secondary mb-0">+91 9165533691</p>
                                        </div>
                                    </div>
                                    <div className="d-flex align-items-start">
                                        <div className="bg-secondary text-white rounded-3 d-flex align-items-center justify-content-center me-3" style={{width: '48px', height: '48px'}}>
                                            <i className="bi bi-geo-alt-fill fs-5"></i>
                                        </div>
                                        <div>
                                            <h3 className="h6 fw-semibold mb-1">Office</h3>
                                            <p className="text-secondary mb-0">Khamgaon, Maharashtra, India</p>
                                        </div>
                                    </div>
                                </div>
                                
                                <div className="mt-4 pt-2">
                                    <h3 className="h6 fw-semibold mb-3">Connect with Us</h3>
                                    <div className="d-flex gap-3">
                                        <a href="#" className="social-icon rounded-3 d-flex align-items-center justify-content-center text-white text-decoration-none">
                                           <svg fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                                        </a>
                                        <a href="#" className="social-icon rounded-3 d-flex align-items-center justify-content-center text-white text-decoration-none">
                                            <i className="bi bi-envelope-fill"></i>
                                        </a>
                                        <a href="#" className="social-icon rounded-3 d-flex align-items-center justify-content-center text-white text-decoration-none">
                                            <svg fill="currentColor" viewBox="0 0 24 24"><path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.748.099.12.112.22.085.342-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.754-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.009 12.017 24c6.624 0 11.99-5.367 11.99-11.987C24.007 5.367 18.641.001 12.017.001z"/></svg>
                                        </a>
                                        <a href="#" className="social-icon whatsapp bg-success rounded-3 d-flex align-items-center justify-content-center text-white text-decoration-none">
                                           <i className="bi bi-whatsapp"></i>
                                        </a>
                                    </div>
                                </div>
                                <button className="btn btn-success w-100 mt-4 py-2 fw-semibold">
                                    <i className="bi bi-whatsapp me-2"></i> Chat on WhatsApp
                                </button>
                            </div>
                        </div>
                    </div>
                </section>

                {/* FAQ Section */}
                <section className="py-5 bg-custom-dark">
                    <div className="container">
                        <div className="text-center mb-5">
                            <h2 className="h2 fw-bold mb-3 text-white">Common Questions</h2>
                        </div>
                        <div className="mx-auto" style={{maxWidth: '800px'}}>
                            <div className="accordion" id="faqAccordion">
                                {[
                                    { id: '1', q: 'What services do you offer?', a: 'We offer comprehensive web development, mobile app development, UI/UX design, digital marketing, and custom software solutions.', color: 'bg-primary' },
                                    { id: '2', q: 'How long does a typical project take?', a: 'Project timelines vary based on complexity. Small projects typically take 1-2 weeks, medium projects 2-4 weeks, and larger solutions can take 6-12 weeks.', color: 'bg-success' },
                                    { id: '3', q: 'Do you provide ongoing support?', a: 'Yes, we offer comprehensive post-launch support including regular updates, security patches, bug fixes, and technical assistance.', color: 'bg-warning text-dark' },
                                    { id: '4', q: 'What technologies do you work with?', a: 'We work with cutting-edge technologies including React, Next.js, Node.js, Python, MongoDB, PostgreSQL, AWS, and Google Cloud.', color: 'bg-info' },
                                    { id: '5', q: 'How do you ensure project quality?', a: 'We follow strict quality assurance processes including code reviews, automated testing, performance optimization, and thorough testing.', color: 'bg-danger' },
                                    { id: '6', q: 'Do you provide training?', a: 'Absolutely! We provide comprehensive training sessions for your team and detailed documentation to ensure you can effectively manage your digital solutions.', color: 'bg-secondary' }
                                ].map(faq => (
                                    <div className="accordion-item rounded-3 mb-3" key={faq.id}>
                                        <h2 className="accordion-header" id={`heading${faq.id}`}>
                                            <button className="accordion-button collapsed rounded-3" type="button" data-bs-toggle="collapse" data-bs-target={`#collapse${faq.id}`}>
                                                <span className={`faq-number ${faq.color} rounded-circle d-flex align-items-center justify-content-center me-3`}>{faq.id}</span>
                                                {faq.q}
                                            </button>
                                        </h2>
                                        <div id={`collapse${faq.id}`} className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                                            <div className="accordion-body">{faq.a}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Final CTA Section */}
                <section className="py-5 text-white gradient-cta">
                    <div className="container text-center">
                        <h2 className="h2 fw-bold mb-3">Ready to Start Your Project?</h2>
                        <p className="lead mb-4 mx-auto" style={{maxWidth: '600px'}}>
                            Let's discuss how we can help bring your vision to life with innovative technology solutions.
                        </p>
                        <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center">
                            <button className="btn btn-light text-brand-blue fw-semibold">
                                <i className="bi bi-envelope-fill me-2"></i> Email Us Now
                            </button>
                            <button className="btn btn-outline-light fw-semibold">
                                <i className="bi bi-telephone-fill me-2"></i> Call Us
                            </button>
                            <button className="btn btn-success fw-semibold">
                                <i className="bi bi-whatsapp me-2"></i> WhatsApp
                            </button>
                        </div>
                    </div>
                </section>
            </div>
        </>
    );
};

export default App;
