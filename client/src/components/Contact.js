import React, { useState } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.message) {
      setError("Please fill in all required fields.");
      return;
    }
    setError("");
    // Here you can connect to a backend API to send email
    setSubmitted(true);
  };

  return (
    <>
      <Navbar />
      <div className="contact-page">

        <section className="contact-hero">
          <div className="ct-badge">📬 Contact Us</div>
          <h1>Get in <span className="gradient-text">Touch</span></h1>
          <p>Have a question, feedback or need help? We're here for you.</p>
        </section>

        <div className="contact-grid">
          {/* Info Cards */}
          <div className="contact-info">
            <div className="ct-info-card">
              <div className="ct-info-icon">📍</div>
              <h3>Our Location</h3>
              <p>Hyderabad, Telangana<br />India — 500001</p>
            </div>
            <div className="ct-info-card">
              <div className="ct-info-icon">📧</div>
              <h3>Email Us</h3>
              <p>support@gigconnecthub.in<br />hello@gigconnecthub.in</p>
            </div>
            <div className="ct-info-card">
              <div className="ct-info-icon">🕐</div>
              <h3>Working Hours</h3>
              <p>Monday – Saturday<br />9:00 AM – 6:00 PM IST</p>
            </div>
            <div className="ct-info-card">
              <div className="ct-info-icon">💬</div>
              <h3>Live Chat</h3>
              <p>Available on the platform<br />for registered users</p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="contact-form-wrap">
            {submitted ? (
              <div className="ct-success">
                <div style={{ fontSize: "3rem" }}>🎉</div>
                <h3>Message Sent!</h3>
                <p>Thank you for reaching out. We'll get back to you within 24 hours.</p>
              </div>
            ) : (
              <>
                <h2 className="ct-form-title">Send us a Message</h2>
                <div className="ct-field">
                  <label>Name *</label>
                  <input placeholder="Your full name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                </div>
                <div className="ct-field">
                  <label>Email *</label>
                  <input type="email" placeholder="your@email.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
                </div>
                <div className="ct-field">
                  <label>Subject</label>
                  <input placeholder="What's this about?" value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} />
                </div>
                <div className="ct-field">
                  <label>Message *</label>
                  <textarea rows={5} placeholder="Tell us how we can help..." value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} />
                </div>
                {error && <div className="ct-error">⚠️ {error}</div>}
                <button className="ct-submit" onClick={handleSubmit}>Send Message →</button>
              </>
            )}
          </div>
        </div>

      </div>
      <Footer />

      <style>{`
        .contact-page { background: #0a0a14; color: #e2e8f0; font-family: 'Segoe UI', sans-serif; min-height: 100vh; }
        .gradient-text { background: linear-gradient(135deg, #6366f1, #06b6d4); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }

        .contact-hero { text-align: center; padding: 5rem 2rem 3rem; }
        .ct-badge { display: inline-block; background: rgba(99,102,241,0.15); border: 1px solid rgba(99,102,241,0.3); color: #818cf8; padding: 6px 16px; border-radius: 20px; font-size: 0.85rem; margin-bottom: 1.5rem; }
        .contact-hero h1 { font-size: 2.8rem; font-weight: 900; color: #f1f5f9; margin-bottom: 0.75rem; }
        .contact-hero p { color: #64748b; font-size: 1.1rem; }

        .contact-grid { max-width: 1100px; margin: 0 auto; padding: 0 2rem 5rem; display: grid; grid-template-columns: 1fr 1.5fr; gap: 3rem; align-items: start; }

        .contact-info { display: flex; flex-direction: column; gap: 1rem; }
        .ct-info-card { background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.07); border-radius: 14px; padding: 1.5rem; transition: all 0.3s; }
        .ct-info-card:hover { border-color: rgba(99,102,241,0.3); }
        .ct-info-icon { font-size: 1.8rem; margin-bottom: 0.75rem; }
        .ct-info-card h3 { color: #f1f5f9; font-size: 1rem; font-weight: 700; margin-bottom: 0.4rem; }
        .ct-info-card p { color: #64748b; font-size: 0.88rem; line-height: 1.6; }

        .contact-form-wrap { background: rgba(255,255,255,0.03); border: 1px solid rgba(99,102,241,0.2); border-radius: 18px; padding: 2.5rem; }
        .ct-form-title { color: #f1f5f9; font-size: 1.4rem; font-weight: 800; margin-bottom: 1.5rem; }
        .ct-field { margin-bottom: 1.25rem; }
        .ct-field label { display: block; color: #94a3b8; font-size: 0.82rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 0.5rem; }
        .ct-field input, .ct-field textarea {
          width: 100%; background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.1);
          border-radius: 10px; padding: 12px 14px; color: #e2e8f0; font-size: 0.95rem;
          font-family: 'Segoe UI', sans-serif; transition: border-color 0.2s; box-sizing: border-box;
          resize: none;
        }
        .ct-field input:focus, .ct-field textarea:focus { outline: none; border-color: rgba(99,102,241,0.5); background: rgba(99,102,241,0.04); }
        .ct-field input::placeholder, .ct-field textarea::placeholder { color: #475569; }
        .ct-error { background: rgba(239,68,68,0.1); border: 1px solid rgba(239,68,68,0.2); color: #f87171; padding: 10px 14px; border-radius: 8px; font-size: 0.88rem; margin-bottom: 1rem; }
        .ct-submit { width: 100%; background: linear-gradient(135deg, #6366f1, #06b6d4); color: white; border: none; border-radius: 10px; padding: 13px; font-size: 1rem; font-weight: 700; cursor: pointer; transition: opacity 0.2s; font-family: 'Segoe UI', sans-serif; }
        .ct-submit:hover { opacity: 0.85; }
        .ct-success { text-align: center; padding: 2rem; }
        .ct-success h3 { color: #10b981; font-size: 1.4rem; margin: 1rem 0 0.5rem; }
        .ct-success p { color: #64748b; }

        @media (max-width: 768px) { .contact-grid { grid-template-columns: 1fr; } .contact-hero h1 { font-size: 1.8rem; } }
      `}</style>
    </>
  );
};

export default Contact;
