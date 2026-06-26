import { useState } from 'react';
import './About.css';

function About({ id }) {
    const [activeTab, setActiveTab] = useState('vision');

    const stats = [
        { val: "35+", label: "Years of Excellence", desc: "Since 1985" },
        { val: "1.2M+", label: "Proud Alumni", desc: "Global leaders" },
        { val: "400+", label: "Campuses", desc: "Pakistan's largest" },
        { val: "100%", label: "Scholarships", desc: "Merit & need-based" }
    ];

    const values = [
        { icon: "🎓", title: "Quality Education", desc: "Modern labs and experienced faculty." },
        { icon: "🏆", title: "Board Positions", desc: "PGC students lead national rankings." },
        { icon: "🌟", title: "Character Building", desc: "Nurturing ethics and leadership." }
    ];

    const tabsData = {
        vision: {
            title: "Our Vision",
            text: "To empower youth with accessible, premium-quality education, nurturing responsible citizens who drive positive national and global progress.",
            highlights: ["Empowered Youth", "Accessible Quality", "Global Standards"]
        },
        mission: {
            title: "Our Mission",
            text: "To cultivate analytical skills, academic rigor, and ethics through experiential teaching, digital learning platforms, and co-curricular programs.",
            highlights: ["Rigor & Ethics", "Digital Learning", "Active Societies"]
        },
        values: {
            title: "Core Values",
            text: "We prioritize Integrity, Academic Excellence, Innovation in Learning, and Equal Opportunities for all students.",
            highlights: ["Integrity First", "Student Support", "Equal Access"]
        }
    };

    const testimonials = [
        {
            name: "Dr. Ayesha Malik",
            role: "Mayo Clinic Consultant",
            avatar: "AM",
            quote: "PGC's top-tier faculty and laboratory resources built the scientific foundation for my medical career.",
            stars: 5
        },
        {
            name: "Saad Imran",
            role: "Staff Engineer at Google",
            avatar: "SI",
            quote: "The emphasis on programming logic and computer labs at Punjab College launched my software career.",
            stars: 5
        }
    ];

    return (
        <section id={id} className="about-section">
            <div className="about-container">
                {/* Section Header */}
                <div className="about-header">
                    <span className="badge-about">🏛️ Get to Know Us</span>
                    <h2 className="title-about">About Punjab College</h2>
                    <p className="desc-about">
                        Punjab Group of Colleges (PGC) is Pakistan's largest educational network. For over three decades, we have mentored millions of students toward outstanding academic achievements.
                    </p>
                </div>

                {/* Grid Layout: Text/Values on Left, Tab/Goals on Right */}
                <div className="about-grid">
                    {/* Left Column: Mission statement and Core items */}
                    <div>
                        <h3 className="about-left-title">Nurturing Leaders</h3>
                        <p className="about-left-desc">
                            We equip students with robust academic foundations, critical thinking abilities, and strong ethical values.
                        </p>
                        
                        <div className="pillars-list">
                            {values.map((v, idx) => (
                                <div key={idx} className="pillar-card">
                                    <div className="pillar-icon-container">{v.icon}</div>
                                    <div>
                                        <h4 className="pillar-title">{v.title}</h4>
                                        <p className="pillar-desc">{v.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right Column: Tab View */}
                    <div className="tabs-container">
                        <div className="tab-headers">
                            {['vision', 'mission', 'values'].map((tab) => (
                                <button
                                    key={tab}
                                    onClick={() => setActiveTab(tab)}
                                    className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
                                >
                                    {tab}
                                </button>
                            ))}
                        </div>

                        <div className="tab-pane">
                            <h4 className="tab-pane-title">{tabsData[activeTab].title}</h4>
                            <p className="tab-pane-text">{tabsData[activeTab].text}</p>
                            <div className="tab-highlights">
                                {tabsData[activeTab].highlights.map((highlight, index) => (
                                    <div key={index} className="tab-highlight-item">
                                        <span className="tab-highlight-bullet">✦</span>
                                        <span>{highlight}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Testimonials Showcase */}
                <div className="testimonials-section">
                    <h3 className="testimonials-title">Alumni Voices</h3>
                    <p className="testimonials-subtitle">Success stories that began on our campuses.</p>
                    <div className="testimonials-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}>
                        {testimonials.map((t, idx) => (
                            <div key={idx} className="testimonial-card">
                                <div className="testimonial-quote-mark">“</div>
                                <div>
                                    <div className="testimonial-stars">{"★".repeat(t.stars)}</div>
                                    <p className="testimonial-text">"{t.quote}"</p>
                                </div>
                                <div className="testimonial-author">
                                    <div className="testimonial-avatar">{t.avatar}</div>
                                    <div>
                                        <h5 className="testimonial-author-name">{t.name}</h5>
                                        <p className="testimonial-author-meta">{t.role}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Legacy Counter Stat Section - Modernized */}
                <div className="stats-container-modern">
                    {stats.map((stat, idx) => (
                        <div key={idx} className="stat-item-modern">
                            <h3 className="stat-val-modern">{stat.val}</h3>
                            <h4 className="stat-label-modern">{stat.label}</h4>
                            <p className="stat-desc-modern">{stat.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default About;