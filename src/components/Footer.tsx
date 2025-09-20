import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="footer py-5">
      <div className="container">
        <div className="row">
          <div className="col-lg-4 col-md-6 mb-4">
            <h5 className="text-white mb-3">
              <i className="bi bi-lightning-charge-fill me-2"></i>
              Maksvision
            </h5>
            <p className="text-light">
              Shaping Tomorrow with Clear Vision
            </p>
             <div className="social-links mt-3">
              <a href="https://www.linkedin.com/company/maskvision-edutech-it-servises" className="me-3" target="_blank" rel="noopener noreferrer">
                <i className="bi bi-linkedin fs-5"></i>
              </a>
              <a href="https://mail.google.com/mail/u/0/?tab=rm&ogbl#inbox?compose=CllgCKCDkjzZJDQnbGQTBsNbmGWjhtrRQlxsJLrPqDJLTwwTjJGbHlqrzszQdQTrxhxscKjnpvq" className="me-3" target="_blank" rel="noopener noreferrer">
                <i className="bi bi-envelope-fill fs-5"></i>
              </a>
              <a href="https://www.instagram.com/maksvisionofficial/profilecard/?igsh=NzY4M3Eya2syZ3Q0" className="me-3" target="_blank" rel="noopener noreferrer">
                <i className="bi bi-instagram fs-5"></i>
              </a>
              <a href="https://wa.me/919156333691" className="me-3" target="_blank" rel="noopener noreferrer">
                <i className="bi bi-whatsapp fs-5"></i>
              </a>
            </div>
          </div>

          <div className="col-lg-2 col-md-6 mb-4">
            <h6 className="text-white mb-3">Quick Links</h6>
            <ul className="list-unstyled">
              {[
                { path: '/', label: 'Home' },
                { path: '/about', label: 'About' },
                { path: '/services', label: 'Services' },
                { path: '/ourwork', label: 'Our Work' },
                { path: '/contact', label: 'Contact' }
              ].map(({ path, label }) => (
                <li key={path}>
                  <Link to={path} className="text-white text-decoration-none">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-lg-3 col-md-6 mb-4">
            <h6 className="text-white mb-3">Services</h6>
            <ul className="list-unstyled">
              {[
                'EdTech Solutions',
                'IT Services',
                'Web Development',
                'Cross-Platform App Development',
                'Custom Solution',
                'Digital Consulting',
                'Business Process Automation',
                'SEO & Performance Optimization'
              ].map((service, index) => (
                <li key={index}>
                  <Link to="/services" className="text-white text-decoration-none">
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-lg-3 col-md-6 mb-4">
            <h6 className="text-white mb-3">Contact Info</h6>
            <ul className="list-unstyled text-light">
              <li>
                <i className="bi bi-envelope me-2"></i>
                maksvisionofficial@gmail.com
              </li>
              <li>
                <i className="bi bi-telephone me-2"></i>
                +91 9156333691
              </li>
              <li>
                <i className="bi bi-geo-alt me-2"></i>
                Khamgaon, Maharashtra
              </li>
            </ul>

           
          </div>
        </div>

        <hr className="my-4" />

        <div className="row align-items-center">
          <div className="col-md-6">
            <p className="mb-0 text-light">
              © 2025 Maksvision Edu Tech and IT Services. All rights reserved.
            </p>
          </div>
          <div className="col-md-6 text-md-end">
            <p className="mb-0 text-light">
              Made with <i className="bi bi-heart-fill text-danger"></i> in India
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
