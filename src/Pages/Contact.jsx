import React, { useState, useEffect } from "react";
import emailjs from "emailjs-com";
import Swal from "sweetalert2";
import { Link } from "react-router-dom";
import "../css/contact.css";
import SEO from '../components/SEO';

function Contact() {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "mainEntity": {
      "@type": "ProfessionalService",
      "name": "Vibes Effect Media",
      "description": "Professional corporate visual documentation and storytelling services for businesses and organizations across Nigeria.",
      "url": "https://vibeseffectmedia.com",
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Our Services",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Corporate Events & Conferences",
              "description": "Professional coverage of board meetings, summits, AGMs, and corporate events with same-day teasers and highlight content."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Training & Capacity-Building Programs",
              "description": "Comprehensive visual documentation of training sessions, workshops, and learning programs."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "CSR & Impact Storytelling",
              "description": "Visual storytelling for Corporate Social Responsibility initiatives and community projects."
            }
          }
        ]
      },
      "areaServed": {
        "@type": "Country",
        "name": "Nigeria"
      },
      "availableChannel": {
        "@type": "ServiceChannel",
        "serviceUrl": "https://vibeseffectmedia.com/contact",
        "servicePhone": "+2348123456789",
        "availableLanguage": ["English"]
      }
    }
  };

  useEffect(() => {
    window.scrollTo(0, 0);
    emailjs.init("u0n3ZGArcD8d3s3Cg");
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const sendEmail = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await emailjs.send(
        "service_Email",
        "template_welcome",
        formData
      );
      await emailjs.send(
        "service_Email",        // same service ID
        "template_admin",    // your admin notify template ID
        {
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
        }
      );

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });

      Swal.fire({
        icon: "success",
        title: "Message sent!",
        text: "Thanks for reaching out, We will get back to you shortly!",
        timer: 2500,
        showConfirmButton: false,
      });
    } catch (error) {
      console.error("Error sending email:", error);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "There was an error sending your message. Please try again later.",
        timer: 3000,
        showConfirmButton: true,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <SEO 
        title="Contact Us - Get in Touch"
        description="Contact Vibes Effect Media for professional photography services in Abuja, Nigeria. Book your session for weddings, portraits, corporate headshots, or events. Call +234 814 198 4085."
        keywords="contact photographer Nigeria, book photography session, Abuja photographer contact, photography booking, photography inquiry"
        url="/contact"
        structuredData={structuredData}
      />
      {/* Hero Section */}
      <section
        id="portfolio"
        className="py-5 d-flex align-items-center hero justify-content-center"
      >
        <div className="container py-5">
          <div className="row justify-content-center text-center mb-5">
            <h2 className="display-5 section-header">Our Contact</h2>
            {/* <p className="lead">
              Need to reach us? Contact us at any time via any of the means
              provided below
            </p> */}
          </div>
        </div>
      </section>

      {/* Contact Info Section */}
      <section>
        <div className="containeri bg1">
          <div className="left-section">
            <main>
              <h4 className="mb-5">Let's create something beautiful together</h4>

              <div className="contact-icon me-3">
                <i className="fa fa-map-marker text-primary fs-4"></i>
              </div>
              <div>
                <h5 className="mb-1">Visit Our Office</h5>
                <p className="mb-5">
                  Behind Queen Esther orphanage Home, Dakwo, Abuja, Nigeria
                </p>
              </div>

              <div className="contact-icon me-3">
                <i className="fa fa-phone text-primary fs-4"></i>
              </div>
              <div>
                <h5 className="mb-1">Phone Number</h5>
                <p className="mb-5">
                  <a href="tel:+2348141984085">+234 814 198 4085</a>
                </p>
              </div>

              <div className="contact-icon me-3">
                <i className="fa fa-envelope text-primary fs-4"></i>
              </div>
              <div>
                <h5 className="mb-1">Email Address</h5>
                <p className="mb-5">
                  <a href="mailto:business.vibeseffectmedia@gmail.com">
                    business.vibeseffectmedia@gmail.com
                  </a>
                </p>
              </div>

              <div className="contact-icon me-3">
                <i className="fa fa-clock text-primary fs-4"></i>
              </div>
              <div>
                <h5 className="mb-1">Working Hours</h5>
                <p className="mb-5">Monday - Friday: 9:00 AM - 6:00 PM</p>
              </div>
            </main>
          </div>

          <div className="right-section">
            <div className="image-container">
              <img
                src="/g&d2.webp"
                alt="Model wearing orange jacket"
                className="model-image"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="contact-form">
        <div className="contact-form-content">
          <h2 className="text-primary">Get in Touch</h2>
          <form onSubmit={sendEmail} className="form-container">
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                type="text"
                className="form-control"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Your full name"
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                className="form-control"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="your.email@example.com"
              />
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input
                type="text"
                className="form-control"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                placeholder="What's this about?"
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                className="form-control"
                id="message"
                name="message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
                placeholder="Tell us more about your inquiry..."
              ></textarea>
            </div>

            <button type="submit" className="btn" disabled={loading}>
              {!loading ? (
                "Send Message"
              ) : (
                <span className="d-flex align-items-center loading justify-content-center">
                  <span
                    className="spinner-border spinner-border-sm me-2"
                    role="status"
                    aria-hidden="true"
                  ></span>
                  Sending...
                </span>
              )}
            </button>
          </form>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <h2>Let's Create Magic</h2>
          <p>
            Ready to book your session or ask a question? We're just a click
            away.
          </p>
          <div className="cta-buttons">
            <Link to="/booking" className="button">
              Book Now
            </Link>
          </div>
          <p className="tagline">
            Vibes Effect Studio – Where energy meets elegance, and every picture
            tells your story.
          </p>
        </div>
      </section>
    </div>
  );
}

export default Contact;
