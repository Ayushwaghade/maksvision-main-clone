import { Linkedin, Github, Globe, MessageSquare, Heart, Mail, Phone, MapPin } from "lucide-react";
import { FaLinkedin, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";


export const Footer = () => {
  const quickLinks = [
    "Home", "About", "Services", "Our Work", "Contact"
  ];
  
  const services = [
    "EdTech Solutions", "IT Services", "Web Development", 
    "Cross-Platform App Development", "Custom Solution",
    "Digital Consulting", "Business Process Automation",
    "SEO & Performance Optimization"
  ];

  const socialLinks = [
    { icon: <Linkedin size={20} />, href: "https://linkedin.com/company/maksvision", label: "LinkedIn", bg: "bg-tag-blue/20 text-tag-blue hover:bg-tag-blue/30" },
    { icon: <Github size={20} />, href: "https://github.com/maksvision", label: "GitHub", bg: "bg-gray-600/50 text-gray-400 hover:bg-gray-600" },
    { icon: <Globe size={20} />, href: "https://maksvision.netlify.app", label: "Website", bg: "bg-gray-600/50 text-gray-400 hover:bg-gray-600" },
    { icon: <MessageSquare size={20} />, href: "mailto:maksvisionofficial@gmail.com", label: "Email", bg: "bg-tag-green/20 text-tag-green hover:bg-tag-green/30" },
  ];

  return (
    <footer className="bg-dark-bg text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Company Info */}
          <div>
            <div className="flex items-center mb-4">
              <img src="https://maksvision.netlify.app/assets/logo-Gx9KZUUT.svg" alt="MaksVision Logo" className="w-10 h-10 mr-3 rounded" />
              <h3 className="text-xl font-bold">MaksVision</h3>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed text-sm">
              Shaping Tomorrow with Clear Vision
            </p>
            <div className="flex space-x-4 mt-4">
  <a
    href="https://linkedin.com/company/maksvision"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="LinkedIn"
    className="w-10 h-10 rounded-full flex items-center justify-center bg-gray-600/50 text-gray-300 hover:bg-primary hover:text-white transition-colors"
  >
    <FaLinkedin size={18} />
  </a>

  <a
    href="mailto:maksvisionofficial@gmail.com"
    aria-label="Email"
    className="w-10 h-10 rounded-full flex items-center justify-center bg-gray-600/50 text-gray-300 hover:bg-red-500 hover:text-white transition-colors"
  >
    <HiOutlineMail size={18} />
  </a>

  <a
    href="https://instagram.com"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Instagram"
    className="w-10 h-10 rounded-full flex items-center justify-center bg-gray-600/50 text-gray-300 hover:bg-pink-500 hover:text-white transition-colors"
  >
    <FaInstagram size={18} />
  </a>

  <a
    href="https://wa.me/919165533691"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="WhatsApp"
    className="w-10 h-10 rounded-full flex items-center justify-center bg-gray-600/50 text-gray-300 hover:bg-green-500 hover:text-white transition-colors"
  >
    <FaWhatsapp size={18} />
  </a>
</div>

          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a 
                    href="#"
                    className="text-gray-300 hover:text-primary transition-colors cursor-pointer text-sm"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Services</h4>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <a 
                    href="#"
                    className="text-gray-300 hover:text-primary transition-colors cursor-pointer text-sm"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Contact Info</h4>
            <div className="space-y-4">
              <div className="flex items-center">
                <Mail className="text-primary mr-3 flex-shrink-0" size={20} />
                <span className="text-gray-300 text-sm">maksvisionofficial@gmail.com</span>
              </div>
              <div className="flex items-center">
                <Phone className="text-primary mr-3 flex-shrink-0" size={20} />
                <span className="text-gray-300 text-sm">+91 9165533691</span>
              </div>
              <div className="flex items-start">
                <MapPin className="text-primary mr-3 flex-shrink-0 mt-0.5" size={20} />
                <span className="text-gray-300 text-sm">Khamgaon, Maharashtra</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2025 MaksVision Edu Tech and IT Services. All rights reserved.
          </p>
          <div className="flex items-center mt-4 md:mt-0">
            <span className="text-gray-400 text-sm mr-2">Made with</span>
            <Heart className="text-red-500" size={16} />
          </div>
        </div>
      </div>
    </footer>
  );
};
