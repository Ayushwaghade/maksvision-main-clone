import React, { useEffect, useState } from 'react';

const Gallery: React.FC = () => {
    const [currentWebSlide, setCurrentWebSlide] = useState(0);
    const [currentMobileSlide, setCurrentMobileSlide] = useState(0);
    const [currentEventSlide, setCurrentEventSlide] = useState(0);

    const webProjects = [
        {
            id: 1,
            title: "E-Learning Platform",
            description: "Modern educational platform with interactive features",
            image: "https://images.pexels.com/photos/574071/pexels-photo-574071.jpeg?auto=compress&cs=tinysrgb&w=800",
            category: "Education"
        },
        {
            id: 2,
            title: "E-Commerce Dashboard",
            description: "Comprehensive admin dashboard for online store",
            image: "https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=800",
            category: "Business"
        },
        {
            id: 3,
            title: "Healthcare Portal",
            description: "Patient management and appointment system",
            image: "https://images.pexels.com/photos/48604/pexels-photo-48604.jpeg?auto=compress&cs=tinysrgb&w=800",
            category: "Healthcare"
        },
        {
            id: 4,
            title: "Financial Dashboard",
            description: "Real-time financial analytics and reporting",
            image: "https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=800",
            category: "Finance"
        }
    ];

    const mobileApps = [
        {
            id: 1,
            title: "Food Delivery App",
            description: "Complete food ordering and delivery solution",
            image: "https://images.pexels.com/photos/4393021/pexels-photo-4393021.jpeg?auto=compress&cs=tinysrgb&w=800",
            category: "Food & Beverage"
        },
        {
            id: 2,
            title: "Fitness Tracker",
            description: "Personal fitness and health monitoring app",
            image: "https://images.pexels.com/photos/4498362/pexels-photo-4498362.jpeg?auto=compress&cs=tinysrgb&w=800",
            category: "Health & Fitness"
        },
        {
            id: 3,
            title: "Task Management App",
            description: "Productivity app for teams and individuals",
            image: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800",
            category: "Productivity"
        },
        {
            id: 4,
            title: "Social Media Platform",
            description: "Community-based social networking app",
            image: "https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=800",
            category: "Social"
        }
    ];

    const eventsAndWorkshops = [
        {
            id: 1,
            title: "React Workshop at MIT College",
            description: "Hands-on React development workshop for students",
            image: "https://images.pexels.com/photos/1181533/pexels-photo-1181533.jpeg?auto=compress&cs=tinysrgb&w=800",
            date: "March 2024"
        },
        {
            id: 2,
            title: "Tech Seminar on AI & ML",
            description: "Expert seminar on artificial intelligence trends",
            image: "https://images.pexels.com/photos/2608517/pexels-photo-2608517.jpeg?auto=compress&cs=tinysrgb&w=800",
            date: "February 2024"
        },
        {
            id: 3,
            title: "Web Development Bootcamp",
            description: "Intensive full-stack development training",
            image: "https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=800",
            date: "January 2024"
        },
        {
            id: 4,
            title: "Student Project Expo",
            description: "Showcase of student final year projects",
            image: "https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=800",
            date: "December 2023"
        },
        {
            id: 5,
            title: "Industry Connect Session",
            description: "Bridging academia and industry professionals",
            image: "https://images.pexels.com/photos/1181317/pexels-photo-1181317.jpeg?auto=compress&cs=tinysrgb&w=800",
            date: "November 2023"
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

        // Auto-advance slideshows
        const webInterval = setInterval(() => {
            setCurrentWebSlide((prev) => (prev + 1) % webProjects.length);
        }, 4000);

        const mobileInterval = setInterval(() => {
            setCurrentMobileSlide((prev) => (prev + 1) % mobileApps.length);
        }, 4500);

        const eventInterval = setInterval(() => {
            setCurrentEventSlide((prev) => (prev + 1) % eventsAndWorkshops.length);
        }, 5000);

        return () => {
            observer.disconnect();
            clearInterval(webInterval);
            clearInterval(mobileInterval);
            clearInterval(eventInterval);
        };
    }, [webProjects.length, mobileApps.length, eventsAndWorkshops.length]);

    const renderSlideshow = (
        items: any[],
        currentSlide: number,
        setCurrentSlide: (index: number) => void,
        title: string,
        subtitle: string,
        type: 'web' | 'mobile' | 'event'
    ) => (
        <div className="slideshow-container">
            <div className="row">
                <div className="col-12 text-center mb-4">
                    <h3 className="fw-bold mb-2">{title}</h3>
                    <p className="text-muted">{subtitle}</p>
                </div>
            </div>

            <div className="position-relative">
                <div className="gallery-slideshow">
                    <div className="slide-track" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
                        {items.map((item, index) => (
                            <div key={item.id} className="gallery-slide">
                                <div className="gallery-item">
                                    <div className="gallery-image-container">
                                        <img
                                            src={item.image}
                                            alt={item.title}
                                            className="gallery-image"
                                        />
                                        <div className="gallery-overlay">
                                            <div className="gallery-content">
                                                <h5 className="text-white fw-bold mb-2">{item.title}</h5>
                                                <p className="text-white-50 mb-3">{item.description}</p>
                                                {type === 'event' && (
                                                    <span className="badge bg-warning">{item.date}</span>
                                                )}
                                                {type !== 'event' && (
                                                    <span className="badge bg-primary">{item.category}</span>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Navigation */}
                <button
                    className="btn btn-primary gallery-nav prev"
                    onClick={() => setCurrentSlide((currentSlide - 1 + items.length) % items.length)}
                >
                    <i className="bi bi-chevron-left"></i>
                </button>
                <button
                    className="btn btn-primary gallery-nav next"
                    onClick={() => setCurrentSlide((currentSlide + 1) % items.length)}
                >
                    <i className="bi bi-chevron-right"></i>
                </button>

                {/* Indicators */}
                <div className="gallery-indicators">
                    {items.map((_, index) => (
                        <button
                            key={index}
                            className={`indicator ${index === currentSlide ? 'active' : ''}`}
                            onClick={() => setCurrentSlide(index)}
                        ></button>
                    ))}
                </div>
            </div>
        </div>
    );

    return (
        <div>
            {/* Header */}
            <section className="py-5 bg-primary text-white">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-lg-8 text-center animate-slide-in-top">
                            <h1 className="display-3 fw-bold mb-4">Our Gallery</h1>
                            <p className="lead">
                                Explore our diverse portfolio of projects, events, and workshops
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Web Development Projects */}
            <section className="py-5">
                <div className="container">
                    <div className="scroll-animate">
                        {renderSlideshow(
                            webProjects,
                            currentWebSlide,
                            setCurrentWebSlide,
                            "Web Development Projects",
                            "Showcasing our modern web applications and platforms",
                            'web'
                        )}
                    </div>
                </div>
            </section>

            {/* Mobile App Development */}
            <section className="py-5 bg-light bg-pattern">
                <div className="container">
                    <div className="scroll-animate">
                        {renderSlideshow(
                            mobileApps,
                            currentMobileSlide,
                            setCurrentMobileSlide,
                            "Mobile App Development",
                            "Feature-rich mobile applications for various industries",
                            'mobile'
                        )}
                    </div>
                </div>
            </section>

            {/* Events and Workshops */}
            <section className="py-5">
                <div className="container">
                    <div className="scroll-animate">
                        {renderSlideshow(
                            eventsAndWorkshops,
                            currentEventSlide,
                            setCurrentEventSlide,
                            "Events & Workshops",
                            "Our educational seminars, workshops, and training sessions",
                            'event'
                        )}
                    </div>
                </div>
            </section>

            {/* Portfolio Stats */}
            <section className="py-5 bg-primary text-white">
                <div className="container">
                    <div className="row text-center">
                        <div className="col-md-3 mb-4 scroll-animate">
                            <div className="animate-pulse">
                                <i className="bi bi-globe display-4 mb-3"></i>
                                <h3 className="fw-bold mb-2">20+</h3>
                                <p className="lead">Web Projects</p>
                            </div>
                        </div>
                        <div className="col-md-3 mb-4 scroll-animate" style={{ animationDelay: '0.1s' }}>
                            <div className="animate-pulse" style={{ animationDelay: '0.5s' }}>
                                <i className="bi bi-phone display-4 mb-3"></i>
                                <h3 className="fw-bold mb-2">15+</h3>
                                <p className="lead">Mobile Apps</p>
                            </div>
                        </div>
                        <div className="col-md-3 mb-4 scroll-animate" style={{ animationDelay: '0.2s' }}>
                            <div className="animate-pulse" style={{ animationDelay: '1s' }}>
                                <i className="bi bi-calendar-event display-4 mb-3"></i>
                                <h3 className="fw-bold mb-2">30+</h3>
                                <p className="lead">Workshops</p>
                            </div>
                        </div>
                        <div className="col-md-3 mb-4 scroll-animate" style={{ animationDelay: '0.3s' }}>
                            <div className="animate-pulse" style={{ animationDelay: '1.5s' }}>
                                <i className="bi bi-award display-4 mb-3"></i>
                                <h3 className="fw-bold mb-2">500+</h3>
                                <p className="lead">Students Trained</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Gallery Grid Preview */}
            <section className="py-5 bg-light bg-pattern">
                <div className="container">
                    <div className="row">
                        <div className="col-12 text-center mb-5 scroll-animate">
                            <h2 className="section-title display-5 fw-bold">
                                Project <span className="gradient-text">Highlights</span>
                            </h2>
                            <p className="lead text-muted">
                                Quick glimpse of our diverse project portfolio
                            </p>
                        </div>
                    </div>

                    <div className="row">
                        {[...webProjects.slice(0, 2), ...mobileApps.slice(0, 2)].map((project, index) => (
                            <div
                                key={project.id}
                                className={`col-lg-3 col-md-6 mb-4 scroll-animate`}
                                style={{ animationDelay: `${index * 0.1}s` }}
                            >
                                <div className="card gallery-card h-100">
                                    <div className="gallery-card-image">
                                        <img
                                            src={project.image}
                                            alt={project.title}
                                            className="card-img-top"
                                        />
                                        <div className="gallery-card-overlay">
                                            <div className="text-center">
                                                <h6 className="text-white fw-bold mb-2">{project.title}</h6>
                                                <p className="text-white-50 small mb-0">{project.description}</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="card-body text-center">
                                        <span className="badge bg-primary">{project.category}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-5 bg-pattern">
                <div className="container text-center scroll-animate">
                    <div className="row justify-content-center">
                        <div className="col-lg-8">
                            <h2 className="display-5 fw-bold mb-4">
                                Inspired by Our <span className="gradient-text">Work</span>?
                            </h2>
                            <p className="lead text-muted mb-5">
                                Let's create something amazing together. Start your project today!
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

export default Gallery;