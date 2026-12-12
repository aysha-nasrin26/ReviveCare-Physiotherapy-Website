
import { Link } from "react-router-dom";
import {
  Heart,
  Target,
  Eye,
  ShieldCheck,
  Activity,
  ArrowRight
} from "lucide-react";
import "./About.css";

function About() {
  return (
    <main className="about-page">

      <section className="about-hero">
        <p className="section-tag">ABOUT REVIVECARE</p>
        <h1>Helping You Move Better, Every Day.</h1>
        <p>
          We focus on personalized physiotherapy and rehabilitation
          care to support better movement, strength, and well-being.
        </p>
      </section>

      <section className="about-intro">
        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800"
            alt="Physiotherapy care"
          />
        </div>

        <div className="about-text">
          <p className="section-tag">WHO WE ARE</p>
          <h2>Your Recovery Is Our Priority</h2>
          <p>
            ReviveCare is a demonstration physiotherapy and
            rehabilitation clinic website created to showcase
            patient-focused healthcare services.
          </p>
          <p>
            Our approach highlights personalized care, guided
            exercises, and rehabilitation plans designed around
            individual recovery goals.
          </p>
          <Link to="/contact" className="about-button">
            Contact Us <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      <section className="mission-section">
        <div className="mission-card">
          <Target size={32} />
          <h3>Our Mission</h3>
          <p>
            To support people in improving mobility, managing pain,
            and building confidence through personalized care.
          </p>
        </div>

        <div className="mission-card">
          <Eye size={32} />
          <h3>Our Vision</h3>
          <p>
            To encourage healthier lives through accessible,
            patient-centered physiotherapy and rehabilitation.
          </p>
        </div>

        <div className="mission-card">
          <Heart size={32} />
          <h3>Our Values</h3>
          <p>
            Compassion, respect, continuous learning, and
            commitment to every individual's recovery journey.
          </p>
        </div>
      </section>

      <section className="approach-section">
        <p className="section-tag">OUR APPROACH</p>
        <h2>Care That Supports Your Recovery</h2>

        <div className="approach-grid">
          <div>
            <ShieldCheck size={28} />
            <h3>Personalized Care</h3>
            <p>Care plans based on individual needs and goals.</p>
          </div>

          <div>
            <Activity size={28} />
            <h3>Guided Rehabilitation</h3>
            <p>Structured exercises to support strength and mobility.</p>
          </div>

          <div>
            <Heart size={28} />
            <h3>Patient Well-being</h3>
            <p>Encouraging comfort, confidence, and healthy movement.</p>
          </div>
        </div>
      </section>

      <section className="about-cta">
        <h2>Take the First Step Towards Better Movement</h2>
        <p>Get in touch with us to make an appointment enquiry.</p>
        <Link to="/contact">Contact Us <ArrowRight size={17} /></Link>
      </section>

    </main>
  );
}

export default About;
