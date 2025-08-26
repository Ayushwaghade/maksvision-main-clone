import React, { useEffect, useState } from 'react';

const OurWork: React.FC = () => {
    const [currentProjectSlide, setCurrentProjectSlide] = useState(0);

    const recentProjects = [
        {
            id: 1,
            title: "E-Learning Management System",
            description: "Comprehensive LMS for educational institutions",
            category: "Academic",
            technologies: ["React", "Node.js", "MongoDB"],
            image: "https://images.pexels.com/photos/574071/pexels-photo-574071.jpeg?auto=compress&cs=tinysrgb&w=800"
        },
        {
            id: 2,
            title: "E-Commerce Platform",
            description: "Modern online shopping solution with payment gateway",
            category: "Commercial",
            technologies: ["Vue.js", "Laravel", "MySQL"],
            image: "https://images.pexels.com/photos/34577/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=800"
        },
        {
            id: 3,
            title: "Hospital Management System",
            description: "Complete healthcare management solution",
            category: "Commercial",
            technologies: ["Angular", "Spring Boot", "PostgreSQL"],
            image: "https://images.pexels.com/photos/48604/pexels-photo-48604.jpeg?auto=compress&cs=tinysrgb&w=800"
        },
        {
            id: 4,
            title: "Student Portal & Academic Tracker",
            description: "Comprehensive student management and tracking system",
            category: "Academic",
            technologies: ["React", "Express.js", "MongoDB"],
            image: "https://images.pexels.com/photos/267507/pexels-photo-267507.jpeg?auto=compress&cs=tinysrgb&w=800"
        },
        {
            id: 5,
            title: "Inventory Management System",
            description: "Real-time inventory tracking and management",
            category: "Commercial",
            technologies: ["Python", "Django", "PostgreSQL"],
            image: "https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=800"
        }
    ];

    const commercialFeedback = [
        {
            id: 1,
            client: "TechStart Solutions",
            project: "E-Commerce Platform",
            rating: 5,
            feedback: "Exceptional work on our e-commerce platform. The team delivered beyond our expectations with a modern, user-friendly interface and robust backend. Sales increased by 40% within the first month!",
            avatar: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&crop=face"
        },
        {
            id: 2,
            client: "HealthCare Plus",
            project: "Hospital Management System",
            rating: 5,
            feedback: "Outstanding development of our hospital management system. The solution streamlined our operations significantly, reduced paperwork by 80%, and improved patient satisfaction scores.",
            avatar: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&crop=face"
        },
        {
            id: 3,
            client: "RetailMax Enterprise",
            project: "Inventory Management",
            rating: 4,
            feedback: "Great experience working with MaksVision. They developed a comprehensive inventory system that reduced our stock discrepancies by 95% and improved order fulfillment speed.",
            avatar: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&crop=face"
        }
    ];

    const academicFeedback = [
        {
            id: 1,
            student: "Vaishnav Badgujar",
            project: "Smart Bus Booking System",
            course: "Adv. S. A. Baheti Arts, Commerce and Science College, Jalgaon",
            rating: 5,
            feedback: "I am very happy with your services. The team was supportive and guided me well throughout my project. Everything was delivered on time with good quality. Thank you for your efforts. I will definitely recommend MaksVision to others.",
            avatar: "https://www.google.com/url?sa=i&url=https%3A%2F%2Fwww.vogue.com%2Fphotovogue%2Fphotographers%2F241103&psig=AOvVaw1jpZrPzKFUYbvSi3exKiDC&ust=1751307329554000&source=images&cd=vfe&opi=89978449&ved=0CBQQjRxqFwoTCLi46quel44DFQAAAAAdAAAAABAE"
        },
        {
            id: 2,
            student: "Komal Darkonde ",
            project: "hospitality + all-in-one system",
            course: "SSBT college of Arts commerce and science Bambhori, Jalgaon ",
            rating: 5,
            feedback: "Working with MaksVision was a great experience. The team not only completed my final year project on time but also helped me understand the concepts deeply. Their guidance boosted my confidence during my viva and practical exams. I would definitely recommend them to anyone looking for genuine academic support.",
            avatar: "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&crop=face"
        },
        {
            id: 3,
            student: "Akshay Johare",
            project: "Online Furnishings Portal",
            course: "Smt. G. G. Khadse College, Muktainagar ",
            rating: 4,
            feedback: "Your guidance, clarity of goals, and on time delivery of project made a big difference. I truly appreciate the Make Vision  Team and direction provided, which helped me stay focused and motivated for my entire project.",
            avatar: "https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&crop=face"
        },
        {
            id: 4,
            student: "Harish Bhamare",
            project: "Total Budget Intelligence Platform",
            course: "Sandip University, nashik ",
            rating: 5,
            feedback: "Working with your team has been an incredibly positive experience. From the beginning, the communication was clear, professional, and timely. Your attention to detail and commitment to delivering high-quality results truly stood out.",
            avatar: "https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&crop=face"
        }
    ];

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

        // Auto-advance slideshow
        const interval = setInterval(() => {
            setCurrentProjectSlide((prev) => (prev + 1) % recentProjects.length);
        }, 5000);

        return () => {
            observer.disconnect();
            clearInterval(interval);
        };
    }, [recentProjects.length]);

    const nextSlide = () => {
        setCurrentProjectSlide((prev) => (prev + 1) % recentProjects.length);
    };

    const prevSlide = () => {
        setCurrentProjectSlide((prev) => (prev - 1 + recentProjects.length) % recentProjects.length);
    };

    const renderStars = (rating: number) => {
        return [...Array(5)].map((_, index) => (
            <i
                key={index}
                className={`bi bi-star${index < rating ? '-fill' : ''} text-warning`}
            ></i>
        ));
    };

    return (
        <div>
            {/* Header */}
            <section className="py-5 bg-primary text-white">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-lg-8 text-center animate-slide-in-top">
                            <h1 className="display-3 fw-bold mb-4">Our Work</h1>
                            <p className="lead">
                                Showcasing our successful projects and client testimonials
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Recent Projects Slideshow */}
            {/* <section className="py-5">
                <div className="container">
                    <div className="row">
                        <div className="col-12 text-center mb-5 scroll-animate">
                            <h2 className="section-title display-5 fw-bold">Recent Projects</h2>
                            <p className="lead text-muted">
                                Take a look at our latest successful implementations
                            </p>
                        </div>
                    </div>

                    <div className="row g-4">
                        {recentProjects.slice(0, 4).map((project, index) => (
                            <div className="col-md-6 col-lg-6" key={project.id}>
                                <div className="card h-100 border-0 shadow scroll-animate">
                                    <div className="position-relative">
                                        <i
                                            className="bi bi-person-circle card-img-top rounded-top"
                                        />
                                        <span
                                            className={`badge ${project.category === "Commercial"
                                                ? "bg-success"
                                                : "bg-primary"
                                                } position-absolute top-0 start-0 m-3`}
                                        >
                                            {project.category}
                                        </span>
                                    </div>
                                    <div className="card-body">
                                        <h5 className="card-title fw-bold">{project.title}</h5>
                                        <p className="card-text text-muted">{project.description}</p>

                                        <div className="mb-3">
                                            <h6 className="fw-bold mb-2">Technologies Used:</h6>
                                            {project.technologies.map((tech, techIndex) => (
                                                <span
                                                    key={techIndex}
                                                    className="badge bg-light text-dark me-2 mb-2"
                                                >
                                                    {tech}
                                                </span>
                                            ))}
                                        </div>

                                        <div className="d-flex align-items-center">
                                            <i className="bi bi-check-circle-fill text-success me-2"></i>
                                            <span className="text-success fw-semibold">
                                                Project Completed
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section> */}


            {/* Commercial Projects Feedback */}
            {/* <section className="py-5 bg-light bg-pattern">
                <div className="container">
                    <div className="row">
                        <div className="col-12 text-center mb-5 scroll-animate">
                            <h2 className="section-title display-5 fw-bold">
                                <i className="bi bi-building text-success me-3"></i>
                                Commercial Projects Feedback
                            </h2>
                            <p className="lead text-muted">
                                What our business clients say about our services
                            </p>
                        </div>
                    </div>

                    <div className="row">
                        {commercialFeedback.map((testimonial, index) => (
                            <div
                                key={testimonial.id}
                                className={`col-lg-4 mb-4 scroll-animate`}
                                style={{ animationDelay: `${index * 0.2}s` }}
                            >
                                <div className="card testimonial-card h-100">
                                    <div className="card-body p-4">
                                        <div className="d-flex align-items-center mb-3">
                                            <img
                                                src={testimonial.avatar}
                                                alt={testimonial.client}
                                                className="rounded-circle me-3"
                                                style={{ width: '60px', height: '60px', objectFit: 'cover' }}
                                            />
                                            <div>
                                                <h6 className="mb-0 fw-bold">{testimonial.client}</h6>
                                                <small className="text-muted">{testimonial.project}</small>
                                            </div>
                                        </div>

                                        <div className="mb-3">
                                            {renderStars(testimonial.rating)}
                                        </div>

                                        <p className="text-muted mb-0">"{testimonial.feedback}"</p>

                                        <div className="mt-3">
                                            <span className="badge bg-success">Commercial Project</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section> */}

            {/* Student Success Stories */}
            <section className="py-5">
                <div className="container">
                    <div className="row">
                        <div className="col-12 text-center mb-5 scroll-animate">
                            <h2 className="section-title display-5 fw-bold">
                                <i className="bi bi-mortarboard text-primary me-3"></i>
                                Student Success Stories
                            </h2>
                            <p className="lead text-muted">
                                Student testimonials about our Service
                            </p>
                        </div>
                    </div>

                    <div className="row">
                        {academicFeedback.map((testimonial, index) => (
                            <div
                                key={testimonial.id}
                                className={`col-lg-6 mb-4 scroll-animate`}
                                style={{ animationDelay: `${index * 0.1}s` }}
                            >
                                <div className="card testimonial-card h-100">
                                    <div className="card-body p-4">
                                        <div className="d-flex align-items-center mb-3">
                                            <i

                                                className="bi bi-person-circle fs-1"
                                                style={{ width: '60px', height: '60px', objectFit: 'cover' }}
                                            />
                                            <div>
                                                <h6 className="mb-0 fw-bold">{testimonial.student}</h6>
                                                <small className="text-muted">{testimonial.course}</small>
                                            </div>
                                        </div>

                                        <div className="mb-3">
                                            {renderStars(testimonial.rating)}
                                        </div>

                                        <h6 className="fw-semibold mb-2">{testimonial.project}</h6>
                                        <p className="text-muted mb-0">"{testimonial.feedback}"</p>

                                        <div className="mt-3">
                                            <span className="badge bg-primary">Academic Project</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Statistics */}
            {/* <section className="py-5 bg-primary text-white">
                <div className="container">
                    <div className="row text-center">
                        <div className="col-md-3 mb-4 scroll-animate">
                            <div className="animate-pulse">
                                <h2 className="display-4 fw-bold mb-2">50+</h2>
                                <p className="lead">Projects Delivered</p>
                            </div>
                        </div>
                        <div className="col-md-3 mb-4 scroll-animate" style={{ animationDelay: '0.1s' }}>
                            <div className="animate-pulse" style={{ animationDelay: '0.5s' }}>
                                <h2 className="display-4 fw-bold mb-2">25+</h2>
                                <p className="lead">Happy Clients</p>
                            </div>
                        </div>
                        <div className="col-md-3 mb-4 scroll-animate" style={{ animationDelay: '0.2s' }}>
                            <div className="animate-pulse" style={{ animationDelay: '1s' }}>
                                <h2 className="display-4 fw-bold mb-2">100+</h2>
                                <p className="lead">Students Guided</p>
                            </div>
                        </div>
                        <div className="col-md-3 mb-4 scroll-animate" style={{ animationDelay: '0.3s' }}>
                            <div className="animate-pulse" style={{ animationDelay: '1.5s' }}>
                                <h2 className="display-4 fw-bold mb-2">98%</h2>
                                <p className="lead">Success Rate</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section> */}

            {/* CTA Section */}
            <section className="py-5 bg-pattern">
                <div className="container text-center scroll-animate">
                    <div className="row justify-content-center">
                        <div className="col-lg-8">
                            <h2 className="display-5 fw-bold mb-4">
                                Ready to Start Your <span className="gradient-text">Project</span>?
                            </h2>
                            <p className="lead text-muted mb-5">
                                Join our satisfied clients and let us help you achieve your goals
                            </p>
                            <div className="d-flex justify-content-center gap-3 flex-wrap">
                                <a href="/contact" className="btn btn-primary btn-lg">
                                    <i className="bi bi-rocket-takeoff me-2"></i>
                                    Start Your Project
                                </a>
                                <a href="/services" className="btn btn-outline-primary btn-lg">
                                    <i className="bi bi-eye me-2"></i>
                                    View Services
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default OurWork;