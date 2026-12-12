
import { useState } from "react";
import { MapPin, Phone, Mail } from "lucide-react";
import "./Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const [success, setSuccess] = useState("");

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.phone.trim() ||
      !formData.message.trim()
    ) {
      alert("Please fill in all fields.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      alert("Please enter a valid email address.");
      return;
    }

    if (!/^[0-9]{10}$/.test(formData.phone)) {
      alert("Please enter a valid 10-digit phone number.");
      return;
    }

    setSuccess("Thank you! Your enquiry has been submitted.");
    setFormData({
      name: "",
      email: "",
      phone: "",
      message: ""
    });
  }

  return (
    <main className="contact-page">
      <section className="contact-hero">
        <p className="section-tag">GET IN TOUCH</p>
        <h1>We're Here to Help You Move Better.</h1>
        <p>Have a question or want to make an appointment enquiry? Contact us.</p>
      </section>

      <section className="contact-container">
        <div className="contact-info">
          <h2>Let's Talk About Your Recovery</h2>
          <p>
            Send us your enquiry. Our demonstration clinic team
            will be happy to assist.
          </p>

          <div className="contact-detail">
            <MapPin />
            <div>
              <h3>Address</h3>
              <p>Demo Clinic Address, Tamil Nadu, India</p>
            </div>
          </div>

          <div className="contact-detail">
            <Phone />
            <div>
              <h3>Phone</h3>
              <p>+91 98765 43210</p>
            </div>
          </div>

          <div className="contact-detail">
            <Mail />
            <div>
              <h3>Email</h3>
              <p>hello@revivecare.example</p>
            </div>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <h2>Send Us a Message</h2>

          <label>Your Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label>Phone Number</label>
          <input
            type="tel"
            name="phone"
            placeholder="10-digit phone number"
            value={formData.phone}
            onChange={handleChange}
            required
          />

          <label>Your Message</label>
          <textarea
            name="message"
            placeholder="How can we help you?"
            rows="4"
            value={formData.message}
            onChange={handleChange}
            required
          />

          <button type="submit">Submit Enquiry</button>

          {success && <p className="success-message">{success}</p>}

          <p className="form-note">
            Demo form only. No information is sent to a server.
          </p>
        </form>
      </section>
    </main>
  );
}

export default Contact;
