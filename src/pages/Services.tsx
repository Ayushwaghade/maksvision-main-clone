import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import "./services.css"; // Assuming your main CSS file is here

const Services: React.FC = () => {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate");
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    const animateElements = document.querySelectorAll(".scroll-animate");
    animateElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div>
      {/* Header */}
      <section className="py-5 bg-gradient-to-br from-blue-700 to-purple-800 text-white text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold">Our Services</h1>
          <p className="text-lg mt-2">
            Comprehensive solutions for education and technology needs
          </p>
        </div>
      </section>

      {/* TechEd Solutions */}
      <section className="py-12 bg-gray-900 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold">TechEd Solutions</h2>
            <p className="text-gray-400 mt-2">
              Transform education with our innovative technology solutions
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gray-800 p-6 rounded-lg shadow-lg scroll-animate">
              <div className="text-center">
                <i className="bi bi-laptop text-4xl text-blue-500 mb-4"></i>
                <h3 className="text-xl font-semibold mb-2">Technical Workshops & Expert-Led Seminars</h3>
                <p className="text-gray-400">
                  Interactive workshops featuring hands-on sessions focused on real-world tech skills and emerging technologies for students and professionals.
                </p>
                <ul className="text-left text-gray-400 list-disc list-inside mt-4 space-y-2">
                  <li>Sessions for professionals</li>
                  <li>Using latest tech</li>
                  <li>Custom academic content delivery</li>
                </ul>
                <div className="mt-4 flex flex-wrap justify-center gap-2">
                  <span className="bg-gray-700 text-sm px-3 py-1 rounded-full">AI & ML</span>
                  <span className="bg-gray-700 text-sm px-3 py-1 rounded-full">Flutter</span>
                  <span className="bg-gray-700 text-sm px-3 py-1 rounded-full">React.js</span>
                </div>
              </div>
            </div>
            <div className="bg-gray-800 p-6 rounded-lg shadow-lg scroll-animate">
              <div className="text-center">
                <i className="bi bi-code-slash text-4xl text-blue-500 mb-4"></i>
                <h3 className="text-xl font-semibold mb-2">Personal project guidance</h3>
                <p className="text-gray-400">
                  Personalized support for academic projects — including mentorship, coding help and documentation.
                </p>
                <ul className="text-left text-gray-400 list-disc list-inside mt-4 space-y-2">
                  <li>One-on-one mentorship</li>
                  <li>Technical implementation support</li>
                  <li>Project report & documentation help</li>
                </ul>
                <div className="mt-4 flex flex-wrap justify-center gap-2">
                  <span className="bg-gray-700 text-sm px-3 py-1 rounded-full">Implementation</span>
                  <span className="bg-gray-700 text-sm px-3 py-1 rounded-full">Mentorship</span>
                  <span className="bg-gray-700 text-sm px-3 py-1 rounded-full">Documentation</span>
                </div>
              </div>
            </div>
            <div className="bg-gray-800 p-6 rounded-lg shadow-lg scroll-animate">
              <div className="text-center">
                <i className="bi bi-cpu text-4xl text-blue-500 mb-4"></i>
                <h3 className="text-xl font-semibold mb-2">Hands-On Skill Development Programs</h3>
                <p className="text-gray-400">
                  Hands-on tech learning through interactive sessions, real-time guidance and practical project work for immersive learning.
                </p>
                <ul className="text-left text-gray-400 list-disc list-inside mt-4 space-y-2">
                  <li>Real-world project-based learning</li>
                  <li>Live coding & test setup</li>
                  <li>Industry-relevant skill development</li>
                </ul>
                <div className="mt-4 flex flex-wrap justify-center gap-2">
                  <span className="bg-gray-700 text-sm px-3 py-1 rounded-full">Workshops</span>
                  <span className="bg-gray-700 text-sm px-3 py-1 rounded-full">Mentorship</span>
                  <span className="bg-gray-700 text-sm px-3 py-1 rounded-full">Courses</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      ---

      {/* IT Services */}
      <section className="py-12 bg-gray-800 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold">Business Solutions</h2>
            <p className="text-gray-400 mt-2">
              Complete IT solutions to power your business growth
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gray-900 p-6 rounded-lg shadow-lg scroll-animate">
              <div className="text-center">
                <i className="bi bi-globe text-4xl text-blue-500 mb-4"></i>
                <h3 className="text-xl font-semibold mb-2">Website & App Development</h3>
                <p className="text-gray-400">
                  Modern, responsive websites and mobile applications built with cutting-edge technologies, optimized for performance, security, and user experience.
                </p>
                <ul className="text-left text-gray-400 list-disc list-inside mt-4 space-y-2">
                  <li>Responsive web design</li>
                  <li>E-commerce solutions</li>
                  <li>Mobile app development</li>
                  <li>SEO & performance optimization</li>
                </ul>
                <div className="mt-4 flex flex-wrap justify-center gap-2">
                  <span className="bg-blue-600 text-sm px-3 py-1 rounded-full">Frontend</span>
                  <span className="bg-blue-600 text-sm px-3 py-1 rounded-full">Backend</span>
                  <span className="bg-blue-600 text-sm px-3 py-1 rounded-full">Mobile</span>
                </div>
              </div>
            </div>
            <div className="bg-gray-900 p-6 rounded-lg shadow-lg scroll-animate">
              <div className="text-center">
                <i className="bi bi-server text-4xl text-blue-500 mb-4"></i>
                <h3 className="text-xl font-semibold mb-2">Software Solutions</h3>
                <p className="text-gray-400">
                  Custom software solutions built to streamline business operations, automate workflows, and solve specific business problems - from concept to deployment.
                </p>
                <ul className="text-left text-gray-400 list-disc list-inside mt-4 space-y-2">
                  <li>Workflow automation</li>
                  <li>Reporting & monitoring systems</li>
                  <li>Inventory & order management</li>
                  <li>Customer development</li>
                </ul>
                <div className="mt-4 flex flex-wrap justify-center gap-2">
                  <span className="bg-green-600 text-sm px-3 py-1 rounded-full">Java</span>
                  <span className="bg-green-600 text-sm px-3 py-1 rounded-full">Spring Boot</span>
                  <span className="bg-green-600 text-sm px-3 py-1 rounded-full">PostgreSQL</span>
                </div>
              </div>
            </div>
            <div className="bg-gray-900 p-6 rounded-lg shadow-lg scroll-animate">
              <div className="text-center">
                <i className="bi bi-puzzle-fill text-4xl text-blue-500 mb-4"></i>
                <h3 className="text-xl font-semibold mb-2">Tech Consulting & Digital Transformation</h3>
                <p className="text-gray-400">
                  Strategic technology consulting to help your business adapt to changing landscapes and stay ahead of technological transformations, and technology adoption.
                </p>
                <ul className="text-left text-gray-400 list-disc list-inside mt-4 space-y-2">
                  <li>IT strategy & roadmap</li>
                  <li>Digital transformation of business</li>
                  <li>Cloud strategy & adoption</li>
                  <li>Cybersecurity solutions</li>
                </ul>
                <div className="mt-4 flex flex-wrap justify-center gap-2">
                  <span className="bg-purple-600 text-sm px-3 py-1 rounded-full">SQL</span>
                  <span className="bg-purple-600 text-sm px-3 py-1 rounded-full">Security</span>
                  <span className="bg-purple-600 text-sm px-3 py-1 rounded-full">Strategy</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      ---

      {/* Service Process */}
      <section className="py-12 bg-gray-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-10">Our Service Process</h2>
          <p className="text-gray-400 mb-8">
            How we deliver exceptional results for our clients
          </p>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="p-4 scroll-animate">
              <div className="flex justify-center items-center w-16 h-16 mx-auto mb-4 bg-purple-700 text-white rounded-full text-2xl font-bold">1</div>
              <h5 className="text-xl font-semibold">Discovery</h5>
              <p className="text-gray-400 mt-2">
                We understand your needs, goals and challenges to create targeted solutions and requirements.
              </p>
            </div>
            <div className="p-4 scroll-animate">
              <div className="flex justify-center items-center w-16 h-16 mx-auto mb-4 bg-purple-700 text-white rounded-full text-2xl font-bold">2</div>
              <h5 className="text-xl font-semibold">Planning</h5>
              <p className="text-gray-400 mt-2">
                We create a detailed project plan with timelines, priorities and clear milestones — ensuring success.
              </p>
            </div>
            <div className="p-4 scroll-animate">
              <div className="flex justify-center items-center w-16 h-16 mx-auto mb-4 bg-purple-700 text-white rounded-full text-2xl font-bold">3</div>
              <h5 className="text-xl font-semibold">Development</h5>
              <p className="text-gray-400 mt-2">
                Our expert team builds your solution using cutting-edge technologies and rigorous quality standards.
              </p>
            </div>
            <div className="p-4 scroll-animate">
              <div className="flex justify-center items-center w-16 h-16 mx-auto mb-4 bg-purple-700 text-white rounded-full text-2xl font-bold">4</div>
              <h5 className="text-xl font-semibold">Delivery</h5>
              <p className="text-gray-400 mt-2">
                We deploy your solution, provide training and offer ongoing support to ensure success.
              </p>
            </div>
          </div>
        </div>
      </section>

      ---

      {/* Tools & Frameworks */}
      <section className="py-12 bg-gray-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-10">Cutting-edge tools and frameworks for modern solutions</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            <div className="bg-gray-900 p-6 rounded-lg shadow-lg scroll-animate">
              <div className="text-center">
                <i className="bi bi-code-slash text-4xl text-blue-400 mb-4"></i>
                <h5 className="text-xl font-semibold">Frontend</h5>
                <div className="mt-4 flex flex-col gap-2">
                  <span className="bg-blue-600 px-3 py-1 rounded-md">React</span>
                  <span className="bg-blue-600 px-3 py-1 rounded-md">Javascript</span>
                  <span className="bg-blue-600 px-3 py-1 rounded-md">Angular</span>
                </div>
              </div>
            </div>
            <div className="bg-gray-900 p-6 rounded-lg shadow-lg scroll-animate">
              <div className="text-center">
                <i className="bi bi-server text-4xl text-green-400 mb-4"></i>
                <h5 className="text-xl font-semibold">Backend</h5>
                <div className="mt-4 flex flex-col gap-2">
                  <span className="bg-green-600 px-3 py-1 rounded-md">Node.js</span>
                  <span className="bg-green-600 px-3 py-1 rounded-md">Python</span>
                  <span className="bg-green-600 px-3 py-1 rounded-md">Java</span>
                  <span className="bg-green-600 px-3 py-1 rounded-md">PHP</span>
                </div>
              </div>
            </div>
            <div className="bg-gray-900 p-6 rounded-lg shadow-lg scroll-animate">
              <div className="text-center">
                <i className="bi bi-database text-4xl text-yellow-400 mb-4"></i>
                <h5 className="text-xl font-semibold">Database</h5>
                <div className="mt-4 flex flex-col gap-2">
                  <span className="bg-yellow-600 px-3 py-1 rounded-md">MongoDB</span>
                  <span className="bg-yellow-600 px-3 py-1 rounded-md">PostgreSQL</span>
                  <span className="bg-yellow-600 px-3 py-1 rounded-md">MongoDB</span>
                  <span className="bg-yellow-600 px-3 py-1 rounded-md">MySQL</span>
                </div>
              </div>
            </div>
            <div className="bg-gray-900 p-6 rounded-lg shadow-lg scroll-animate">
              <div className="text-center">
                <i className="bi bi-cloud text-4xl text-blue-400 mb-4"></i>
                <h5 className="text-xl font-semibold">Cloud</h5>
                <div className="mt-4 flex flex-col gap-2">
                  <span className="bg-blue-600 px-3 py-1 rounded-md">AWS</span>
                  <span className="bg-blue-600 px-3 py-1 rounded-md">Azure</span>
                  <span className="bg-blue-600 px-3 py-1 rounded-md">GCP</span>
                  <span className="bg-blue-600 px-3 py-1 rounded-md">Docker</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      ---

      {/* CTA Section */}
      <section className="py-12 bg-gradient-to-r from-blue-700 to-purple-800 text-white text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-lg mb-6">
            Let's discuss your project and find the perfect solution for your needs
          </p>
          <div className="flex flex-col md:flex-row justify-center gap-4">
            <Link to="/contact" className="bg-white text-black px-6 py-3 rounded-lg font-semibold hover:bg-gray-200 transition-colors">
              <i className="bi bi-chat-dots me-2"></i> Get a Quote
            </Link>
            <a href="mailto:maksvisionofficial@gmail.com" className="bg-black text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors">
              <i className="bi bi-envelope me-2"></i> Email Us
            </a>
            <a href="tel:+919165533691" className="bg-green-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-600 transition-colors">
              <i className="bi bi-telephone me-2"></i> Call Now
            </a>
          </div>
        </div>
      </section>

      ---
      
      {/* Footer */}
      <footer className="py-8 bg-gray-900 text-gray-400">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center md:text-left">
            <div>
              <h5 className="text-white text-lg font-semibold mb-2">MaksVision</h5>
              <p className="text-sm">Shaping Tomorrow with Clear Vision</p>
              <div className="flex justify-center md:justify-start gap-4 mt-4">
                <a href="#" className="text-gray-400 hover:text-white"><i className="bi bi-linkedin"></i></a>
                <a href="#" className="text-gray-400 hover:text-white"><i className="bi bi-instagram"></i></a>
                <a href="#" className="text-gray-400 hover:text-white"><i className="bi bi-whatsapp"></i></a>
              </div>
            </div>
            <div>
              <h5 className="text-white text-lg font-semibold mb-2">Quick Links</h5>
              <ul className="space-y-2">
                <li><Link to="/" className="hover:text-white">Home</Link></li>
                <li><Link to="/about" className="hover:text-white">About</Link></li>
                <li><Link to="/services" className="hover:text-white">Services</Link></li>
                <li><Link to="/work" className="hover:text-white">Our Work</Link></li>
                <li><Link to="/contact" className="hover:text-white">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h5 className="text-white text-lg font-semibold mb-2">Services</h5>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-white">EdTech Solutions</a></li>
                <li><a href="#" className="hover:text-white">IT Services</a></li>
                <li><a href="#" className="hover:text-white">Web Development</a></li>
                <li><a href="#" className="hover:text-white">Cross-Platform App Development</a></li>
                <li><a href="#" className="hover:text-white">Custom Solution</a></li>
                <li><a href="#" className="hover:text-white">Digital Consulting</a></li>
                <li><a href="#" className="hover:text-white">Business Process Automation</a></li>
                <li><a href="#" className="hover:text-white">SEO & Performance Optimization</a></li>
              </ul>
            </div>
            <div>
              <h5 className="text-white text-lg font-semibold mb-2">Contact Info</h5>
              <ul className="space-y-2">
                <li><a href="mailto:maksvisionofficial@gmail.com" className="hover:text-white flex items-center justify-center md:justify-start gap-2"><i className="bi bi-envelope"></i> maksvisionofficial@gmail.com</a></li>
                <li><a href="tel:+919165533691" className="hover:text-white flex items-center justify-center md:justify-start gap-2"><i className="bi bi-phone"></i> +91 9165533691</a></li>
                <li className="flex items-center justify-center md:justify-start gap-2"><i className="bi bi-geo-alt"></i> Khamgaon, Maharashtra</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-4 text-center text-sm">
            <p>© 2025 MaksVision Edu Tech and IT Services. All rights reserved.</p>
            <p className="mt-1">Made with ❤️</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Services;