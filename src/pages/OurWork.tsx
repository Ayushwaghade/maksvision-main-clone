import React, { useState, useEffect } from "react";
import {
  Star,
  Rocket,
  Eye,
  Smartphone,
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Github,
  Twitter,
  MessageCircle,
  Heart,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import "../index.css";


// Import local images
import Img1 from "../assets/GalImg1.jpg";
import Img2 from "../assets/GalImg2.jpg";
import Img3 from "../assets/GalImg3.png";
import Img4 from "../assets/GalImg4.jpg";
import Img5 from "../assets/GalImg5.png";
import p1 from "../assets/person1.png";
import p2 from "../assets/person2.jpg";

const OurWork = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const sliderImages = [Img1, Img2, Img3, Img4, Img5];

  // Auto-slide every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % sliderImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [sliderImages.length]);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % sliderImages.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + sliderImages.length) % sliderImages.length);
  const goToSlide = (index: number) => setCurrentSlide(index);

  const testimonials = [
    {
      id: 1,
      name: "Vaishnav Badgurjar",
      college: "S.C.S. Agrawal Arts, Commerce and Science College, Navsan",
      project: "Smart Bus Booking System",
      rating: 5,
      testimonial:
        "I am very happy with your service. The team was supportive and guided me well throughout my project. Everything was delivered on time with good quality. Thank you for your efforts. I will definitely recommend MaksVision to others.",
      avatar: p1,
    },
    {
      id: 2,
      name: "Akshay Johare",
      college: "BT college of Arts commerce and science Bamhori Jabalpur",
      project: "hospitality + all-in-one system",
      rating: 5,
      testimonial:
        "Working with MaksVision was a great experience. The team not only completed my final year project on time but also helped me understand the concepts deeply. Their guidance boosted my confidence during exams.",
      avatar: p2,
    },
    {
      id: 4,
      name: "Harish Bhamore",
      college: "Sandip University, Nashik",
      project: "Total Budget Intelligence Platform",
      rating: 5,
      testimonial:
        "Working with your team has been an incredibly positive experience. From the beginning, the communication was clear, professional, and timely. Your attention to detail and commitment to delivering high-quality results truly stood out.",
      avatar: p2,
    },
    {
      id: 3,
      name: "Komal Dorkende",
      college: "SHET, D.G. Khedkar College, Malegaon",
      project: "Online Furnishings Portal",
      rating: 5,
      testimonial:
        "Your guidance, clarity of goals, and on-time delivery of project made a big difference. I truly appreciate the MaksVision team and direction they provided, which helped me stay focused and motivated for my entire project.",
      avatar: p1,
    }
    
  ];

  const quickLinks = ["Home", "About", "Services", "Our Work", "Contact"];
  const services = [
    "EdTech Solutions",
    "IT Services",
    "Web Development",
    "Cross-Platform App Development",
    "Custom Solution",
    "Digital Consulting",
    "Business Process Automation",
    "SEO & Performance Optimization",
  ];
  const socialIcons = [
    { name: "LinkedIn", icon: Linkedin },
    { name: "GitHub", icon: Github },
    { name: "Twitter", icon: Twitter },
    { name: "WhatsApp", icon: MessageCircle },
  ];

  return (
    <div className="g-ourwork-container">
      {/* Header Section */}
      <section className="g-header-section">
        <div className="g-header-content">
          <h1 className="g-main-title">Our Work</h1>
          <p className="g-main-subtitle">Showcasing our successful projects and client testimonials</p>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="g-featured-section">
        <div className="g-featured-container">
          <div className="g-featured-content">
            <div className="g-featured-text">
              <h2 className="g-featured-title">Featured Projects</h2>
              <h3 className="g-featured-subtitle">Transforming Ideas into Digital Reality</h3>
              <p className="g-featured-description">
                At MaksVision, we specialize in creating innovative digital solutions that drive business growth and enhance user experiences.
             
                Each project represents our commitment to excellence, cutting-edge technology, and client satisfaction.
              
                Our portfolio showcases a diverse range of projects spanning e-commerce platforms, educational systems, healthcare applications, and enterprise solutions.
              </p>
            </div>

            {/* Slider */}
            <div className="g-featured-slider">
              <div className="g-slider-container">
                <div className="g-slider-wrapper" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
                  {sliderImages.map((image, index) => (
                    <div key={index} className="g-slide">
                      <img src={image || "/placeholder.svg"} alt={`Project ${index + 1}`} className="g-slide-image" />
                    </div>
                  ))}
                </div>

                <button className="g-slider-btn g-slider-prev" onClick={prevSlide}>
                  <ChevronLeft size={24} />
                </button>
                <button className="g-slider-btn g-slider-next" onClick={nextSlide}>
                  <ChevronRight size={24} />
                </button>
              </div>

              <div className="g-slider-dots">
                {sliderImages.map((_, index) => (
                  <button
                    key={index}
                    className={`g-dot ${index === currentSlide ? "g-dot-active" : ""}`}
                    onClick={() => goToSlide(index)}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Student Testimonials */}
      <section className="g-testimonials-section">
        <div className="g-testimonials-container">
          <div className="g-section-header">
            <h2 className="g-section-title">Student Success Stories</h2>
            <p className="g-section-subtitle">Student testimonials about our Service</p>
          </div>
          <div className="g-testimonials-grid">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="g-testimonial-card">
                <div className="g-card-header">
                  <img src={testimonial.avatar || "/placeholder.svg"} alt={testimonial.name} className="g-avatar" />
                  <div className="g-student-info">
                    <h3 className="g-student-name">{testimonial.name}</h3>
                    <p className="g-student-college">{testimonial.college}</p>
                  </div>
                </div>
                <div className="g-rating">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="g-star" fill="currentColor" size={16} />
                  ))}
                </div>
                <h4 className="g-project-title">{testimonial.project}</h4>
                <p className="g-testimonial-text">{testimonial.testimonial}</p>
                <button className="g-academic-btn">Academic Project</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="g-cta-section">
        <div className="g-cta-content">
          <h2 className="g-cta-title">
            Ready to Start Your <span className="g-highlight">Project?</span>
          </h2>
          <p className="g-cta-subtitle">Join our satisfied clients and let us help you achieve your goals</p>
          <div className="g-cta-buttons">
            <button className="g-btn-primary">
              <Rocket className="g-btn-icon" size={20} />
              Start Your Project
            </button>
            <button className="g-btn-secondary">
              <Eye className="g-btn-icon" size={20} />
              View Services
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default OurWork;
