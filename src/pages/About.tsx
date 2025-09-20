import React from 'react';
import { Users, Star, TrendingUp, Heart, Zap, Shield, Target, Eye, DollarSign, Lightbulb, BarChart3, CheckCircle, Award, Handshake, Code, Headphones, LineChart } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="about-page">
     
      {/* Our Story Section */}
      <section className="story-section">
        <div className="container">
          <div className="story-content">
            <div className="story-text">
              <h2 className="section-title">Our Story</h2>
              <p className="story-description">
                MaksVision EduTech & IT Services was founded to bridge the gap between traditional education and modern technology. Our aim is to provide technical knowledge practical and accessible for students and businesses.
              </p>
              <p className="story-description">
                With a dedicated team and strong commitment to quality, we deliver industry-standard projects and IT solutions that create real value. We guide students as they evolve their subjects and support organizations with effective technology services. We aspire to be a trusted partner for educational institutions and businesses by providing impactful solutions, continuous care, mentorship and innovative services for a better tomorrow.
              </p>
              
              <div className="story-badges">
                <div className="badge-item">
                  <span className="check-icon">✓</span>
                  <span>Expert Team</span>
                </div>
                <div className="badge-item">
                  <span className="check-icon">✓</span>
                  <span>Growth Oriented</span>
                </div>
                <div className="badge-item">
                  <span className="check-icon">✓</span>
                  <span>Quality Focus</span>
                </div>
                <div className="badge-item">
                  <span className="check-icon">✓</span>
                  <span>Client Focused</span>
                </div>
              </div>
            </div>

            <div className="story-features">
              <div className="feature-item expert-team">
                <div className="feature-icon1">
                  <Users size={24} />
                </div>
                <span className="feature-label">Expert Team</span>
              </div>
              
              <div className="feature-item quality-focus">
                <div className="feature-icon2">
                  <Star size={24} />
                </div>
                <span className="feature-label">Quality Focus</span>
              </div>
              
              <div className="feature-item growth-oriented">
                <div className="feature-icon3">
                  <TrendingUp size={24} />
                </div>
                <span className="feature-label">Growth Oriented</span>
              </div>
              
              <div className="feature-item passion">
                <div className="feature-icon4">
                  <Heart size={24} />
                </div>
                <span className="feature-label">Passion</span>
              </div>
              
              <div className="feature-item innovation">
                <div className="feature-icon5">
                  <Zap size={24} />
                </div>
                <span className="feature-label">Innovation</span>
              </div>
              
              <div className="feature-item reliability">
                <div className="feature-icon6">
                  <Shield size={24} />
                </div>
                <span className="feature-label">Reliability</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="mission-vision-section">
        <div className="container">
          <div className="mission-vision-grid">
            <div className="mission-card">
              <center>
                <div className="card-icon">
                  <Target size={32} />
                </div>
              </center>
              <h3 className="card-title"><center>Our Mission</center></h3>
              <p className="card-description">
                To empower students, institutions and businesses with practical and innovative technology solutions that enhance learning, improve efficiency, and drive growth. We are committed to making quality education and IT services accessible for a better tomorrow.
              </p>
              <div className="card-tags">
                <span className="tag tag-blue">Education</span>
                <span className="tag tag-purple">Innovation</span>
                <span className="tag tag-green">Growth</span>
              </div>
            </div>

            <div className="vision-card">
              <center>
                <div className="card-icon">
                  <Eye size={32} />
                </div>
              </center>
              <h3 className="card-title"><center>Our Vision</center></h3>
              <p className="card-description">
                To be India's leading trusted technology solutions provider, known for innovation, reliability, and client-focused services. We envision a future where technology seamlessly integrates with education for limitless opportunities.
              </p>
              <div className="card-tags">
                <span className="tag tag-teal">Trust</span>
                <span className="tag tag-blue">Tech Focus</span>
                <span className="tag tag-purple">Client Serve</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="why-choose-section">
        <div className="container">
          <h2 className="section-title">Why Choose <span className="highlight">Maksvision</span>?</h2>
          <p className="section-subtitle">Three core principles that set us apart</p>

          <div className="principles-grid">
            <div className="principle-card">
              <div className="principle-icon affordable">
                <DollarSign size={32} />
              </div>
              <h3 className="principle-title">Affordable</h3>
              <p className="principle-description">
                Quality solutions at fair prices, ensuring maximum value without compromising functionality.
              </p>
              <ul className="principle-list">
                <li><span className="check-mark">✓</span> Transparent pricing</li>
                <li><span className="check-mark">✓</span> No hidden costs</li>
                <li><span className="check-mark">✓</span> Flexible payment options</li>
                <li><span className="check-mark">✓</span> Value for money</li>
              </ul>
            </div>

            <div className="principle-card">
              <div className="principle-icon innovative">
                <Lightbulb size={32} />
              </div>
              <h3 className="principle-title">Innovative</h3>
              <p className="principle-description">
                We keep ahead with the latest technologies to solve real-world problems creatively.
              </p>
              <ul className="principle-list">
                <li><span className="check-mark">✓</span> Latest technologies</li>
                <li><span className="check-mark">✓</span> Creative problem-solving</li>
                <li><span className="check-mark">✓</span> Cutting-edge solutions</li>
                <li><span className="check-mark">✓</span> Continuous learning</li>
              </ul>
            </div>

            <div className="principle-card">
              <div className="principle-icon scalable">
                <BarChart3 size={32} />
              </div>
              <h3 className="principle-title">Scalable</h3>
              <p className="principle-description">
                Our solutions grow with your needs, from feedback to large enterprises.
              </p>
              <ul className="principle-list">
                <li><span className="check-mark">✓</span> Modular architecture</li>
                <li><span className="check-mark">✓</span> Easy upgrades</li>
                <li><span className="check-mark">✓</span> Performance optimization</li>
                <li><span className="check-mark">✓</span> Future-proof design</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values Section */}
      <section className="values-section">
        <div className="container">
          <h2 className="section-title values-title">Our Values</h2>
          <p className="section-subtitle values-subtitle">The principles that guide our work and relationships</p>

          <div className="values-grid">
            <div className="value-item">
              <div className="value-icon integrity">
                <CheckCircle size={32} />
              </div>
              <h3 className="value-title">Integrity</h3>
              <p className="value-description">
                Honest, transparent, and ethical in all our dealings
              </p>
            </div>

            <div className="value-item">
              <div className="value-icon passion">
                <Heart size={32} />
              </div>
              <h3 className="value-title">Passion</h3>
              <p className="value-description">
                Genuinely passionate about technology and education
              </p>
            </div>

            <div className="value-item">
              <div className="value-icon excellence">
                <Award size={32} />
              </div>
              <h3 className="value-title">Excellence</h3>
              <p className="value-description">
                Committed to delivering the highest quality results
              </p>
            </div>

            <div className="value-item">
              <div className="value-icon collaboration">
                <Handshake size={32} />
              </div>
              <h3 className="value-title">Collaboration</h3>
              <p className="value-description">
                Working together to achieve common goals
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Meet Our Team Section */}
      <section className="team-section">
        <div className="container">
          <h2 className="section-title">Meet Our Team</h2>
          <p className="section-subtitle">Passionate professionals dedicated to your success</p>

          <div className="team-grid">
            <div className="team-card">
              <div className="team-icon development">
                <Users size={32} />
              </div>
              <h3 className="team-title">Development Team</h3>
              <p className="team-description">
                Expert developers with years of experience
              </p>
              <div className="team-tags">
                <span className="team-tag tag-blue">HTML</span>
                <span className="team-tag tag-blue">JS</span>
                <span className="team-tag tag-blue">Android</span>
              </div>
            </div>

            <div className="team-card">
              <div className="team-icon support">
                <Headphones size={32} />
              </div>
              <h3 className="team-title">Support Team</h3>
              <p className="team-description">
                24/7 customer support specialists
              </p>
              <div className="team-tags">
                <span className="team-tag tag-green">Support</span>
                <span className="team-tag tag-green">Training</span>
                <span className="team-tag tag-green">Maintenance</span>
              </div>
            </div>

            <div className="team-card">
              <div className="team-icon strategy">
                <TrendingUp size={32} />
              </div>
              <h3 className="team-title">Strategy Team</h3>
              <p className="team-description">
                Business analysts and consultants
              </p>
              <div className="team-tags">
                <span className="team-tag tag-orange">Strategy</span>
                <span className="team-tag tag-orange">Analysis</span>
                <span className="team-tag tag-orange">Planning</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;