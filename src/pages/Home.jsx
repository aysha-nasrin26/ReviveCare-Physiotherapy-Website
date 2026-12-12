import { Link } from "react-router-dom";
import "./Home.css";
import {
  ArrowRight,
  Play,
  ShieldCheck,
  HeartPulse,
  Activity,
  Dumbbell,
  PersonStanding,
  Bone,
  Accessibility
} from "lucide-react";
function Home() {
  return (
    <main>
      <section className="hero">
        <div className="hero-container">
          <div className="hero-content">
            <div className="hero-label">
              <span className="label-dot"></span>
              YOUR JOURNEY TO BETTER MOVEMENT
            </div>
            <h1>
              Move Better.
              <br />
              <span>Live Better.</span>
            </h1>
            <p className="hero-description">
              Personalized physiotherapy and expert rehabilitation
              care to help you recover, regain strength, and return
              to the life you love.
            </p>
            <div className="hero-buttons">
              <Link to="/contact" className="primary-btn">
                Book an Appointment <ArrowRight size={18} />
              </Link>
              <Link to="/about" className="secondary-btn">
                <span className="play-icon"><Play size={14} /></span>
                Discover Our Care
              </Link>
            </div>
            <div className="hero-trust">
              <div className="trust-icon">
                <ShieldCheck size={21} />
              </div>
              <div>
                <strong>Care that puts you first</strong>
                <small>Personalized treatment. Every step.</small>
              </div>
            </div>
          </div>
          <div className="hero-visual">
            <img 
              src="https://plus.unsplash.com/premium_photo-1661767448598-f42428886f1c?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
              alt="Healthcare professional providing patient care"
            />
            <div className="floating-card">
              <div className="floating-icon">
                <HeartPulse size={23} />
              </div>
              <div>
                <strong>Care. Recover. Thrive.</strong>
                <small>Every movement matters.</small>
              </div>
            </div>
          </div>
        </div>
      </section>
{/* Services Section */}
<section className="services-section">
  <div className="section-heading">
    <span>WHAT WE OFFER</span>
    <h2>Care That Helps You Move Forward</h2>
    <p>
      Explore our personalized physiotherapy and
      rehabilitation services designed to support
      your recovery and wellbeing.
    </p>
  </div>
  <div className="services-grid">
    <div className="service-card">
      <Activity size={30} />
      <h3>Orthopedic Physiotherapy</h3>
      <p>Care for joint pain, muscle injuries and movement difficulties.</p>
    </div>
    <div className="service-card">
      <Dumbbell size={30} />
      <h3>Sports Rehabilitation</h3>
      <p>Guided rehabilitation to support recovery after sports injuries.</p>
    </div>
    <div className="service-card">
      <Accessibility size={30} />
      <h3>Neurological Rehabilitation</h3>
      <p>Movement and mobility support for neurological conditions.</p>
    </div>
    <div className="service-card">
      <HeartPulse size={30} />
      <h3>Post-Surgery Rehabilitation</h3>
      <p>Structured exercises to support recovery after surgery.</p>
    </div>
    <div className="service-card">
      <Bone size={30} />
      <h3>Pain Management</h3>
      <p>Personalized care to help manage pain and improve mobility.</p>
    </div>
    <div className="service-card">
      <PersonStanding size={30} />
      <h3>Exercise Therapy</h3>
      <p>Guided exercises to improve strength, balance and flexibility.</p>
    </div>
  </div>
</section>

{/* About Clinic Section */}
<section className="about-preview">

  <div className="about-image">
    <img
      src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=900&q=85"
      alt="Physiotherapy and patient care"
    />
  </div>

  <div className="about-content">
    <span className="about-label">ABOUT REVIVECARE</span>

    <h2>
      Helping You Get Back to
      <span> Living Your Best Life</span>
    </h2>

    <p>
      At ReviveCare, we believe that every movement
      matters. Our approach focuses on personalized
      physiotherapy and rehabilitation to support
      better mobility, strength and wellbeing.
    </p>

    <div className="about-points">
      <div>
        <span>✓</span>
        Personalized Treatment Plans
      </div>

      <div>
        <span>✓</span>
        Patient-Centered Care
      </div>

      <div>
        <span>✓</span>
        Focus on Recovery and Mobility
      </div>
    </div>

    <Link to="/about" className="about-btn">
      Learn More About Us →
    </Link>
  </div>

</section>

{/* Our Experts Section */}
<section className="experts-section">

  <div className="section-heading">
    <span>MEET OUR TEAM</span>
    <h2>Guided by Care, Driven by Expertise</h2>
    <p>
      Our sample specialist profiles represent the
      different areas of physiotherapy and rehabilitation.
    </p>
  </div>

  <div className="experts-grid">

    <div className="expert-card">
      <img
        src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80"
        alt="Sample physiotherapist profile"
      />
      <div className="expert-info">
        <h3>Dr. Sarah Williams</h3>
        <span>Orthopedic Physiotherapy</span>
        <p>BPT, MPT – Orthopedics (Sample)</p>
      </div>
    </div>

    <div className="expert-card">
      <img
        src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=600&q=80"
        alt="Sample physiotherapist profile"
      />
      <div className="expert-info">
        <h3>Dr. James Anderson</h3>
        <span>Sports Rehabilitation</span>
        <p>BPT, MPT – Sports Physiotherapy (Sample)</p>
      </div>
    </div>

    <div className="expert-card">
      <img
        src="https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=600&q=80"
        alt="Sample physiotherapist profile"
      />
      <div className="expert-info">
        <h3>Dr. Emily Carter</h3>
        <span>Neurological Rehabilitation</span>
        <p>BPT, MPT – Neurology (Sample)</p>
      </div>
    </div>

  </div>
</section>

{/* Testimonials */}
<section className="testimonials-section">
  <p className="section-tag">PATIENT EXPERIENCES</p>
  <h2>What People Say About Our Care</h2>

  <div className="testimonial-grid">
    <div className="testimonial-card">
      <p>"The care approach made me feel supported throughout my recovery."</p>
      <h4>Sample Patient 1</h4>
      <span>Orthopedic Care</span>
    </div>

    <div className="testimonial-card">
      <p>"The guided exercises helped me understand the importance of mobility."</p>
      <h4>Sample Patient 2</h4>
      <span>Rehabilitation Care</span>
    </div>

    <div className="testimonial-card">
      <p>"A welcoming and patient-focused experience from beginning to end."</p>
      <h4>Sample Patient 3</h4>
      <span>Physiotherapy Care</span>
    </div>
  </div>
  <p className="demo-note">Illustrative sample testimonials for this demo website.</p>
</section>

{/* Facilities */}
<section className="facilities-section">
  <p className="section-tag">OUR FACILITIES</p>
  <h2>A Supportive Environment for Recovery</h2>

  <div className="facilities-grid">
    <div className="facility-card">
      <h3>Exercise & Therapy Area</h3>
      <p>A dedicated space for guided exercises and rehabilitation activities.</p>
    </div>

    <div className="facility-card">
      <h3>Rehabilitation Equipment</h3>
      <p>Equipment-based activities designed to support strength and mobility.</p>
    </div>

    <div className="facility-card">
      <h3>Patient Care Space</h3>
      <p>A comfortable environment focused on individual care and support.</p>
    </div>
  </div>
  <p className="demo-note">Illustrative facility descriptions for this demo website.</p>
</section>

{/* Appointment CTA */}
<section className="appointment-cta">
  <h2>Ready to Start Your Recovery Journey?</h2>
  <p>
    Take the first step towards better movement
    and a healthier life.
  </p>
  <Link to="/contact" className="cta-button">
    Book Your Appointment →
  </Link>
</section>

{/* Footer */}
<footer className="footer">
  <div className="footer-content">
    <div>
      <h2>ReviveCare</h2>
      <p>Physiotherapy & Rehabilitation</p>
      <p>Helping you move better and live better.</p>
    </div>

    <div>
      <h3>Quick Links</h3>
      <Link to="/">Home</Link>
      <Link to="/about">About Us</Link>
      <Link to="/contact">Contact Us</Link>
    </div>

    <div>
      <h3>Contact</h3>
      <p>Email: hello@revivecare.example</p>
      <p>Phone: +91 98765 43210</p>
    </div>
  </div>

  <div className="footer-bottom">
    © 2026 ReviveCare. Demo Website for Internship Assignment.
  </div>
</footer>

    </main>
  );
}

export default Home;
