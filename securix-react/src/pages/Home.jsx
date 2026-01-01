import React from "react";
import CurrentTime from "../components/CurrentTime";
import { GradientText } from "../components/TextReveal";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <>
      {/* Hero Section */}
      <section id="hero" className="hero-section">
        <div className="page-container">
          <h1><GradientText>Scan • Connect • Grow</GradientText></h1>
          <p className="hero-description">Cybersecurity is a <GradientText>Shared Responsibility</GradientText>. We empower businesses with Web & Mobile Development, IoT Forensics, Cloud Security, and Expert Training.</p>
          <div className="current-time-display">
            Current time (UTC): <CurrentTime />
          </div>
          <div className="hero-cta-buttons">
            <button className="cta-button primary" onClick={() => navigate('/about')}>Learn More About Us</button>
            <button className="cta-button secondary" onClick={() => navigate('/services')}>Explore Our Services</button>
          </div>
        </div>
      </section>

      {/* Company Overview Section */}
      <section className="page-section company-overview">
        <div className="page-container">
          <h2>Why Securix?</h2>
          <p className="section-description">Trusted by 250+ global clients with 15+ years of expertise in cybersecurity</p>
          <div className="grid-4">
            <div className="info-card">
              <div className="info-number">500+</div>
              <p className="info-label">Projects Delivered</p>
              <p className="info-text">Comprehensive security solutions across industries</p>
            </div>
            <div className="info-card">
              <div className="info-number">250+</div>
              <p className="info-label">Clients Worldwide</p>
              <p className="info-text">From startups to enterprise corporations</p>
            </div>
            <div className="info-card">
              <div className="info-number">15+</div>
              <p className="info-label">Years Experience</p>
              <p className="info-text">Industry leadership in security innovation</p>
            </div>
            <div className="info-card">
              <div className="info-number">99.9%</div>
              <p className="info-label">Client Satisfaction</p>
              <p className="info-text">Committed to excellence and results</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview Section */}
      <section className="page-section services-preview">
        <div className="page-container">
          <h2>Our Core Services</h2>
          <p className="section-description">Comprehensive security solutions tailored to your business needs</p>
          <div className="grid-3">
            <div className="service-preview-card">
              <div className="service-icon">🔍</div>
              <h3>Security Assessment</h3>
              <p>Comprehensive vulnerability analysis and security audits for your systems</p>
            </div>
            <div className="service-preview-card">
              <div className="service-icon">🛡️</div>
              <h3>Web & Mobile Security</h3>
              <p>Secure development and penetration testing for applications</p>
            </div>
            <div className="service-preview-card">
              <div className="service-icon">☁️</div>
              <h3>Cloud Security</h3>
              <p>AWS, Azure, GCP security configuration and monitoring</p>
            </div>
            <div className="service-preview-card">
              <div className="service-icon">📱</div>
              <h3>IoT Forensics</h3>
              <p>Advanced forensic analysis for IoT devices and networks</p>
            </div>
            <div className="service-preview-card">
              <div className="service-icon">🎓</div>
              <h3>Expert Training</h3>
              <p>Security awareness and technical training programs</p>
            </div>
            <div className="service-preview-card">
              <div className="service-icon">🚨</div>
              <h3>Incident Response</h3>
              <p>24/7 emergency response and breach management</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section className="page-section featured-projects">
        <div className="page-container">
          <h2>Featured Work</h2>
          <p className="section-description">See how we help businesses secure their digital assets</p>
          <div className="grid-3">
            <div className="project-card-home">
              <div className="project-badge">Case Study</div>
              <h3>Financial Services Security Upgrade</h3>
              <p className="project-client">Leading Financial Institution</p>
              <p>Implemented comprehensive security infrastructure including penetration testing, compliance audit, and security awareness training.</p>
              <div className="project-tags">
                <span>Compliance</span>
                <span>Infrastructure</span>
                <span>Training</span>
              </div>
            </div>
            <div className="project-card-home">
              <div className="project-badge">Case Study</div>
              <h3>E-Commerce Platform Hardening</h3>
              <p className="project-client">Global Retail Brand</p>
              <p>Secured web application with comprehensive security assessment, code review, and deployment of WAF and DDoS protection.</p>
              <div className="project-tags">
                <span>Web Security</span>
                <span>PCI DSS</span>
                <span>DDoS</span>
              </div>
            </div>
            <div className="project-card-home">
              <div className="project-badge">Case Study</div>
              <h3>Cloud Migration & Security</h3>
              <p className="project-client">SaaS Technology Company</p>
              <p>Guided secure cloud migration to AWS with infrastructure as code, IAM configuration, and continuous security monitoring.</p>
              <div className="project-tags">
                <span>Cloud</span>
                <span>AWS</span>
                <span>DevSecOps</span>
              </div>
            </div>
          </div>
          <div className="view-all-cta">
            <button className="cta-button primary" onClick={() => navigate('/projects')}>View All Projects</button>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="page-section cta-section">
        <div className="page-container">
          <h2>Ready to Secure Your Business?</h2>
          <p>Get in touch with our security experts today</p>
          <div className="cta-button-group">
            <button className="cta-button primary" onClick={() => navigate('/contact')}>Start a Consultation</button>
            <button className="cta-button secondary" onClick={() => navigate('/services')}>Explore Services</button>
          </div>
        </div>
      </section>
    </>
  );
}
