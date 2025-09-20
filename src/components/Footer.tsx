import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    // Styles adapted from the HomePage theme to ensure consistency.
    const customFooterStyles = `
        .footer-themed {
            background-color: #172A46; /* bg-brand-card */
            color: #8892B0; /* text-muted-foreground */
            font-size: 0.9rem;
        }
        .footer-themed h5, .footer-themed h6 {
            color: #CCD6F6; /* text-foreground / text-light */
        }
        .footer-themed .footer-link {
            color: #8892B0;
            text-decoration: none;
            transition: color 0.2s ease-in-out;
        }
        .footer-themed .footer-link:hover {
            color: #64FFDA; /* text-brand-accent */
        }
        .footer-themed .contact-icon {
            color: #64FFDA; /* text-brand-accent */
        }
        .footer-themed .social-links a {
            color: #8892B0;
            transition: color 0.2s ease-in-out;
        }
        .footer-themed .social-links a:hover {
            color: #64FFDA;
        }
        .footer-themed hr {
            border-color: rgba(136, 146, 176, 0.3);
        }
    `;

    const quickLinks = [
        { path: '/', label: 'Home' },
        { path: '/about', label: 'About' },
        { path: '/services', label: 'Services' },
        { path: '/ourwork', label: 'Our Work' },
        { path: '/contact', label: 'Contact' }
    ];

    const services = [
        'EdTech Solutions', 'IT Services', 'Web Development', 
        'Cross-Platform App Development', 'Custom Solution', 'Digital Consulting',
        'Business Process Automation', 'SEO & Performance Optimization'
    ];

    return (
        <>
            <style>{customFooterStyles}</style>
            <footer className="footer-themed py-5">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-4 col-md-6 mb-4 mb-lg-0">
                            <h5 className="fw-bold mb-3">
                                <i className="bi bi-lightning-charge-fill me-2 text-brand-purple"></i>
                                MaksVision
                            </h5>
                            <p className="pe-3">
                                Shaping Tomorrow with Clear Vision
                            </p>
                        </div>

                        <div className="col-lg-2 col-md-6 mb-4 mb-lg-0">
                            <h6 className="fw-bold mb-3">Quick Links</h6>
                            <ul className="list-unstyled">
                                {quickLinks.map(({ path, label }) => (
                                    <li key={path} className="mb-2">
                                        <Link to={path} className="footer-link">
                                            {label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="col-lg-3 col-md-6 mb-4 mb-md-0">
                            <h6 className="fw-bold mb-3">Services</h6>
                            <ul className="list-unstyled">
                                {services.map((service, index) => (
                                    <li key={index} className="mb-2">
                                        <Link to="/services" className="footer-link">
                                            {service}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="col-lg-3 col-md-6">
                            <h6 className="fw-bold mb-3">Contact Info</h6>
                            <ul className="list-unstyled">
                                <li className="d-flex mb-2">
                                    <i className="bi bi-envelope me-2 contact-icon"></i>
                                    <span>maksvisionofficial@gmail.com</span>
                                </li>
                                <li className="d-flex mb-2">
                                    <i className="bi bi-telephone me-2 contact-icon"></i>
                                    <span>+91 9156333691</span>
                                </li>
                                <li className="d-flex">
                                    <i className="bi bi-geo-alt me-2 contact-icon"></i>
                                    <span>Khamgaon, Maharashtra</span>
                                </li>
                            </ul>
                            <div className="social-links mt-3 d-flex gap-3">
                                <a href="https://www.linkedin.com/company/maskvision-edutech-it-servises" target="_blank" rel="noopener noreferrer">
                                    <i className="bi bi-linkedin fs-5"></i>
                                </a>
                                <a href="https://www.instagram.com/maksvisionofficial/profilecard/?igsh=NzY4M3Eya2syZ3Q0" target="_blank" rel="noopener noreferrer">
                                    <i className="bi bi-instagram fs-5"></i>
                                </a>
                                <a href="https://wa.me/919156333691" target="_blank" rel="noopener noreferrer">
                                    <i className="bi bi-whatsapp fs-5"></i>
                                </a>
                                 <a href="mailto:maksvisionofficial@gmail.com" target="_blank" rel="noopener noreferrer">
                                    <i className="bi bi-envelope-fill fs-5"></i>
                                </a>
                            </div>
                        </div>
                    </div>

                    <hr className="my-4" />

                    <div className="row align-items-center">
                        <div className="col-md-6">
                            <p className="mb-0">
                                © {new Date().getFullYear()} MaksVision Edu Tech and IT Services. All rights reserved.
                            </p>
                        </div>
                        <div className="col-md-6 text-md-end">
                            <p className="mb-0">
                                Made with <i className="bi bi-heart-fill text-danger"></i> in India
                            </p>
                        </div>
                    </div>
                </div>
            </footer>
        </>
    );
};

export default Footer;
