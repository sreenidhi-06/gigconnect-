import React, { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

const Services = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", "Development", "Design", "Writing", "Marketing", "Data", "Video"];

  const services = [
    { icon: "💻", title: "Web Development", category: "Development", desc: "Custom websites, e-commerce, React, PHP, WordPress and more.", price: "From ₹5,000", gigconnects: 120 },
    { icon: "📱", title: "Mobile App Development", category: "Development", desc: "Android and iOS apps built with Flutter, React Native or native code.", price: "From ₹15,000", gigconnects: 60 },
    { icon: "🛒", title: "E-Commerce Development", category: "Development", desc: "Shopify, WooCommerce and custom online store development.", price: "From ₹8,000", gigconnects: 45 },
    { icon: "🎨", title: "Logo & Branding", category: "Design", desc: "Professional logos, brand identity, color palettes and guidelines.", price: "From ₹1,500", gigconnects: 85 },
    { icon: "🖼️", title: "UI/UX Design", category: "Design", desc: "Figma designs, wireframes, prototypes and user research.", price: "From ₹3,000", gigconnects: 70 },
    { icon: "📊", title: "Presentation Design", category: "Design", desc: "Stunning PowerPoint and Google Slides decks for business.", price: "From ₹1,000", gigconnects: 40 },
    { icon: "✍️", title: "Content Writing", category: "Writing", desc: "Blog posts, articles, website copy and SEO content.", price: "From ₹500", gigconnects: 95 },
    { icon: "📝", title: "Copywriting", category: "Writing", desc: "Sales pages, ad copy, email sequences and product descriptions.", price: "From ₹800", gigconnects: 55 },
    { icon: "📣", title: "Social Media Marketing", category: "Marketing", desc: "Instagram, Facebook and LinkedIn management and growth.", price: "From ₹3,000/mo", gigconnects: 65 },
    { icon: "🔍", title: "SEO Services", category: "Marketing", desc: "On-page SEO, link building, keyword research and audits.", price: "From ₹2,500", gigconnects: 50 },
    { icon: "📈", title: "Data Analysis", category: "Data", desc: "Python, Excel, Power BI dashboards and business insights.", price: "From ₹4,000", gigconnects: 45 },
    { icon: "🎥", title: "Video Editing", category: "Video", desc: "YouTube videos, reels, ads, and corporate presentations.", price: "From ₹1,500", gigconnects: 70 },
  ];

  const filtered = activeCategory === "All" ? services : services.filter(s => s.category === activeCategory);

  return (
    <>
      <Navbar />
      <div className="services-page">

        {/* Hero */}
        <section className="services-hero">
          <div className="sh-badge">🛠️ 100+ Services Available</div>
          <h1>Find the Perfect Service<br /><span className="gradient-text">For Your Business</span></h1>
          <p>Hire skilled gigconnects in Hyderabad for any project, any budget.</p>
          <Link to="/signup" className="btn-primary-hero">Get Started Free →</Link>
        </section>

        {/* Category Tabs */}
        <div className="services-categories">
          {categories.map(cat => (
            <button
              key={cat}
              className={`cat-btn ${activeCategory === cat ? "active" : ""}`}
              onClick={() => setActiveCategory(cat)}
            >{cat}</button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="services-grid">
          {filtered.map((s, i) => (
            <Link to="/signup" key={i} className="service-card">
              <div className="sc-icon">{s.icon}</div>
              <h3 className="sc-title">{s.title}</h3>
              <p className="sc-desc">{s.desc}</p>
              <div className="sc-footer">
                <span className="sc-price">{s.price}</span>
                <span className="sc-count">{s.gigconnects}+ gigconnects</span>
              </div>
            </Link>
          ))}
        </div>

        {/* CTA */}
        <section className="services-cta">
          <h2>Can't find what you need?</h2>
          <p>Post a custom job and let gigconnects come to you</p>
          <Link to="/signup" className="btn-primary-hero">Post a Job Free</Link>
        </section>

      </div>
      <Footer />

      <style>{`
        .services-page { background: #0a0a14; color: #e2e8f0; font-family: 'Segoe UI', sans-serif; min-height: 100vh; }
        .gradient-text { background: linear-gradient(135deg, #6366f1, #06b6d4); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
        .btn-primary-hero { background: linear-gradient(135deg, #6366f1, #06b6d4); color: white; padding: 12px 28px; border-radius: 10px; text-decoration: none; font-weight: 700; font-size: 1rem; transition: opacity 0.2s; display: inline-block; }
        .btn-primary-hero:hover { opacity: 0.85; color: white; }

        .services-hero { text-align: center; padding: 5rem 2rem 3rem; }
        .sh-badge { display: inline-block; background: rgba(99,102,241,0.15); border: 1px solid rgba(99,102,241,0.3); color: #818cf8; padding: 6px 16px; border-radius: 20px; font-size: 0.85rem; margin-bottom: 1.5rem; }
        .services-hero h1 { font-size: 2.8rem; font-weight: 900; color: #f1f5f9; margin-bottom: 1rem; line-height: 1.2; }
        .services-hero p { color: #64748b; font-size: 1.1rem; margin-bottom: 2rem; }

        .services-categories { display: flex; gap: 0.75rem; justify-content: center; flex-wrap: wrap; padding: 0 2rem 2rem; }
        .cat-btn { background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); color: #64748b; padding: 8px 20px; border-radius: 20px; cursor: pointer; font-size: 0.9rem; transition: all 0.2s; }
        .cat-btn.active, .cat-btn:hover { background: rgba(99,102,241,0.15); border-color: rgba(99,102,241,0.4); color: #818cf8; }

        .services-grid { max-width: 1200px; margin: 0 auto; padding: 0 2rem 4rem; display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; }
        .service-card { background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.07); border-radius: 16px; padding: 1.75rem; text-decoration: none; transition: all 0.3s; display: block; }
        .service-card:hover { border-color: rgba(99,102,241,0.4); background: rgba(99,102,241,0.05); transform: translateY(-4px); box-shadow: 0 12px 40px rgba(0,0,0,0.3); }
        .sc-icon { font-size: 2.5rem; margin-bottom: 1rem; }
        .sc-title { color: #f1f5f9; font-size: 1.05rem; font-weight: 700; margin-bottom: 0.5rem; }
        .sc-desc { color: #64748b; font-size: 0.88rem; line-height: 1.6; margin-bottom: 1.25rem; }
        .sc-footer { display: flex; justify-content: space-between; align-items: center; }
        .sc-price { color: #10b981; font-weight: 700; font-size: 0.9rem; }
        .sc-count { color: #475569; font-size: 0.8rem; }

        .services-cta { text-align: center; padding: 4rem 2rem; background: linear-gradient(135deg, rgba(99,102,241,0.08), rgba(6,182,212,0.08)); border-top: 1px solid rgba(99,102,241,0.1); }
        .services-cta h2 { color: #f1f5f9; font-size: 2rem; font-weight: 800; margin-bottom: 0.5rem; }
        .services-cta p { color: #64748b; margin-bottom: 2rem; }

        @media (max-width: 900px) { .services-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 600px) { .services-grid { grid-template-columns: 1fr; } .services-hero h1 { font-size: 1.8rem; } }
      `}</style>
    </>
  );
};

export default Services;
