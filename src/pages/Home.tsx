import React from 'react';

// This component assumes Bootstrap 5 CSS and Bootstrap Icons are loaded in your main HTML file.
// For example, in your public/index.html:
// <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
// <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css">

const App = () => {

    const customStyles = `
        body {
            font-family: 'Inter', sans-serif; /* Assumes Inter font is loaded */
            color: #CCD6F6; /* text-foreground */
            background-color: #0A192F;
        }

        /* --- Custom Brand Colors & Gradients --- */
        .bg-brand-navy { background-color: #0A192F; }
        .bg-brand-card { background-color: #172A46; }
        .text-brand-purple { color: #8A42DB; }
        .text-brand-blue { color: #54A0FF; }
        .text-brand-accent { color: #64FFDA; }
        .text-muted-foreground { color: #8892B0; }
        
        .btn-brand-purple {
            background-color: #8A42DB;
            color: white;
            border-color: #8A42DB;
            transition: background-color 0.3s ease;
        }
        .btn-brand-purple:hover {
            background-color: #7a38c4;
            border-color: #7a38c4;
        }

        .btn-outline-muted {
            border-color: #8892B0;
            color: #CCD6F6;
            transition: background-color 0.3s ease;
        }
        .btn-outline-muted:hover {
            background-color: rgba(136, 146, 176, 0.1);
            color: #CCD6F6;
        }
        
        .gradient-cta {
            background-image: linear-gradient(to right, #8A42DB, #54A0FF);
        }

        /* --- Header Styling --- */
        .navbar-custom {
            background-color: rgba(10, 25, 47, 0.85);
            backdrop-filter: blur(10px);
            -webkit-backdrop-filter: blur(10px);
        }
        .navbar-custom .navbar-brand, .navbar-custom .nav-link {
            color: #CCD6F6;
        }
        .navbar-custom .nav-link:hover {
            color: #8A42DB;
        }
        .navbar-custom .nav-link.active {
            color: #8A42DB !important;
            font-weight: 600;
        }

        /* --- Component & Section Styling --- */
        .hero-section {
            padding-top: 100px; /* Offset for fixed navbar */
            min-height: 100vh;
            display: flex;
            align-items: center;
        }
        
        .hero-visual .card {
             background-image: linear-gradient(to bottom right, #172A46, #0A192F);
             box-shadow: 0 10px 30px -15px rgba(138, 66, 219, 0.2);
        }
        
        .hero-visual-item {
            border-radius: 0.75rem;
            padding: 1.5rem;
            transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .hero-visual-item:hover {
            transform: translateY(-5px);
            box-shadow: 0 0 20px rgba(100, 255, 218, 0.15);
        }
        .hero-visual-item i {
            font-size: 2rem;
            margin-bottom: 0.75rem;
        }

        .services-card {
            background-color: #172A46;
            transition: all 0.3s ease;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
        }
        .services-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 10px 30px -15px rgba(138, 66, 219, 0.3);
        }
        .services-icon-bg {
            width: 4rem;
            height: 4rem;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 0.75rem;
            transition: transform 0.3s ease;
        }
        .services-card:hover .services-icon-bg {
             transform: scale(1.1);
        }
        
        .why-choose-us-icon-bg {
            width: 5rem;
            height: 5rem;
            margin: auto;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 1rem;
            transition: transform 0.3s ease;
        }
        .why-choose-us-item:hover .why-choose-us-icon-bg {
            transform: scale(1.1);
        }
        
        .list-checked {
            list-style: none;
            padding-left: 0;
        }
        .list-checked li {
            display: flex;
            align-items: center;
        }
        .list-checked .bi-check-lg {
            margin-right: 0.5rem;
        }
        
        .bg-purple-soft { background-color: rgba(138, 66, 219, 0.2); }
        .bg-blue-soft { background-color: rgba(84, 160, 255, 0.2); }
        .bg-accent-soft { background-color: rgba(100, 255, 218, 0.2); }
        
        /* --- Footer --- */
        .footer-link {
            color: #8892B0;
            text-decoration: none;
            transition: color 0.2s ease-in-out;
            display: inline-block;
            margin-bottom: 0.5rem;
        }
        .footer-link:hover {
            color: #64FFDA;
        }
        .footer-social-icon {
            width: 40px;
            height: 40px;
            border: 1px solid #8892B0;
            color: #8892B0;
            transition: all 0.3s ease;
        }
        .footer-social-icon:hover {
            background-color: #64FFDA;
            color: #0A192F;
            border-color: #64FFDA;
        }
    `;

    const services = [
        { title: 'Web Development', icon: 'bi-display', color: 'purple', points: ['React & Next.js Development', 'Progressive Web Apps', 'E-commerce Solutions'], description: 'Modern, responsive websites and web applications built with the latest technologies.' },
        { title: 'Backend Systems', icon: 'bi-database-gear', color: 'blue', points: ['API Development', 'Database Design', 'Microservices Architecture'], description: 'Robust server-side solutions and APIs that power your applications with security.' },
        { title: 'EdTech Solutions', icon: 'bi-globe2', color: 'accent', points: ['Learning Management Systems', 'Student Information Systems', 'Assessment Platforms'], description: 'Educational technology platforms that enhance learning experiences.' },
    ];
    
    const whyChooseUs = [
        { title: 'Excellence', icon: 'bi-bullseye', color: 'purple', description: 'Delivering top-quality solutions with attention to every detail.' },
        { title: 'Innovation', icon: 'bi-lightbulb', color: 'blue', description: 'Cutting-edge technology and creative problem-solving approaches.' },
        { title: 'Partnership', icon: 'bi-people', color: 'accent', description: 'Building lasting relationships through trust and collaboration.' },
        { title: 'Support', icon: 'bi-gear', color: 'purple', description: 'Comprehensive ongoing support and maintenance for your solutions.' },
    ];

    return (
        <>
            <style>{customStyles}</style>
            <main className="bg-brand-navy">
                {/* Hero Section */}
                <section className="hero-section px-3">
                    <div className="container">
                        <div className="row align-items-center g-5">
                            <div className="col-lg-6">
                                <div className="py-5">
                                    <h1 className="display-3 fw-bold lh-tight">
                                        <span className="text-light">Providing The Best</span><br />
                                        <span className="text-brand-purple">Services</span>
                                        <span className="text-light"> & </span>
                                        <span className="text-brand-blue">IT Solutions</span>
                                    </h1>
                                    <p className="lead text-muted-foreground my-4" style={{maxWidth: '500px'}}>
                                        We specialize in delivering innovative technology solutions that drive business growth and educational excellence through cutting-edge development and strategic consulting.
                                    </p>
                                    <div className="d-flex flex-column flex-sm-row gap-3">
                                        <button className="btn btn-brand-purple btn-lg px-4">
                                            Get Started <i className="bi bi-arrow-right ms-2"></i>
                                        </button>
                                        <button className="btn btn-outline-muted btn-lg px-4">
                                            Learn More
                                        </button>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-6 hero-visual">
                               <div className="card border-0 p-4">
                                   <div className="row g-3">
                                       <div className="col-6 text-center">
                                           <div className="bg-purple-soft hero-visual-item">
                                                <i className="bi bi-display text-brand-purple"></i>
                                                <p className="mb-0 fw-medium">Web Development</p>
                                           </div>
                                       </div>
                                       <div className="col-6 text-center">
                                           <div className="bg-blue-soft hero-visual-item">
                                                <i className="bi bi-database-gear text-brand-blue"></i>
                                                <p className="mb-0 fw-medium">Backend Systems</p>
                                           </div>
                                       </div>
                                       <div className="col-6 text-center">
                                            <div className="bg-accent-soft hero-visual-item">
                                                <i className="bi bi-globe2 text-brand-accent"></i>
                                                <p className="mb-0 fw-medium">Cloud Solutions</p>
                                           </div>
                                       </div>
                                       <div className="col-6 text-center">
                                           <div className="bg-purple-soft hero-visual-item">
                                                <i className="bi bi-code-slash text-brand-purple"></i>
                                                <p className="mb-0 fw-medium">Custom Software</p>
                                           </div>
                                       </div>
                                   </div>
                               </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Services Section */}
                <section className="py-5">
                    <div className="container">
                        <div className="text-center mb-5">
                            <h2 className="display-5 fw-bold"><span className="text-light">Services We</span> <span className="text-brand-purple">Offer</span></h2>
                            <p className="lead text-muted-foreground mx-auto" style={{maxWidth: '600px'}}>
                                Comprehensive solutions designed to accelerate your digital transformation and educational objectives.
                            </p>
                        </div>
                        <div className="row g-4">
                            {services.map(service => (
                                <div className="col-lg-4 col-md-6" key={service.title}>
                                    <div className="card services-card border-0 p-4 h-100">
                                        <div className="card-body">
                                            <div className={`services-icon-bg bg-${service.color}-soft mb-4`}>
                                                <i className={`bi ${service.icon} text-brand-${service.color}`} style={{fontSize: '2rem'}}></i>
                                            </div>
                                            <h3 className="h5 fw-bold text-light mb-3">{service.title}</h3>
                                            <p className="text-muted-foreground">{service.description}</p>
                                            <ul className="list-checked vstack gap-2 mt-4">
                                                {service.points.map(point => (
                                                    <li key={point}>
                                                        <i className={`bi bi-check-lg text-brand-${service.color}`}></i>
                                                        <small>{point}</small>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Why Choose Us Section */}
                <section className="py-5">
                    <div className="container">
                        <div className="text-center mb-5">
                            <h2 className="display-5 fw-bold"><span className="text-light">Why Choose</span> <span className="text-brand-purple">MaksVision?</span></h2>
                            <p className="lead text-muted-foreground mx-auto" style={{maxWidth: '600px'}}>
                                We deliver exceptional results through innovation, expertise, and dedication to your success.
                            </p>
                        </div>
                        <div className="row g-4">
                            {whyChooseUs.map(item => (
                                <div className="col-md-6 col-lg-3 why-choose-us-item" key={item.title}>
                                    <div className="text-center p-3">
                                        <div className={`why-choose-us-icon-bg bg-${item.color}-soft mb-4`}>
                                            <i className={`bi ${item.icon} text-brand-${item.color}`} style={{fontSize: '2.5rem'}}></i>
                                        </div>
                                        <h3 className="h5 fw-bold text-light mb-2">{item.title}</h3>
                                        <p className="text-muted-foreground mb-0">{item.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="py-5 px-3">
                    <div className="container">
                        <div className="gradient-cta rounded-4 p-5 text-center text-white">
                            <h2 className="display-5 fw-bold mb-3">Ready to Transform Your<br/>Digital Future?</h2>
                            <p className="lead mb-4 mx-auto" style={{maxWidth: '600px'}}>
                                Let's discuss how MaksVision can help you achieve your goals with innovative technology solutions.
                            </p>
                            <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center">
                                <button className="btn btn-light btn-lg text-brand-purple fw-semibold px-4">
                                    Get Started Today <i className="bi bi-arrow-right ms-2"></i>
                                </button>
                                <button className="btn btn-outline-light btn-lg fw-semibold px-4">
                                    View Our Portfolio
                                </button>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
        </>
    );
};

export default App;

