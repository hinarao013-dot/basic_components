import { useState } from 'react';

function Footer({ onNavigate }) {
    const quickLinks = ['Home', 'About', 'Departments', 'Programs', 'Admissions', 'Contact'];
    const [hoveredLink, setHoveredLink] = useState(null);
    const [hoveredSocial, setHoveredSocial] = useState(null);

    const socialLinks = [
        { icon: "🌐", name: "Facebook", url: "#" },
        { icon: "🐦", name: "Twitter", url: "#" },
        { icon: "📸", name: "Instagram", url: "#" },
        { icon: "💼", name: "LinkedIn", url: "#" }
    ];

    return (
        <footer
            style={{
                background: "linear-gradient(180deg, #2c2b6f 0%, #17163f 100%)",
                color: "#e2e8f0",
                padding: "60px 40px 30px 40px",
                fontFamily: "'Outfit', system-ui, sans-serif",
                borderTop: "4px solid #e13a27",
                boxShadow: "0 -5px 25px rgba(0, 0, 0, 0.15)"
            }}
        >
            <div
                style={{
                    maxWidth: "1200px",
                    margin: "0 auto",
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
                    gap: "40px",
                    marginBottom: "40px"
                }}
            >
                {/* Column 1: Info & Tagline */}
                <div style={{ textAlign: "left" }}>
                    <h3 style={{
                        color: "white",
                        fontSize: "1.6rem",
                        marginBottom: "15px",
                        fontWeight: "800",
                        letterSpacing: "-0.5px"
                    }}>
                        <span>Punjab</span> <span style={{ color: "#e13a27" }}>College</span>
                    </h3>
                    <p style={{
                        color: "#cbd5e1",
                        lineHeight: "1.6",
                        fontSize: "0.95rem",
                        marginBottom: "20px"
                    }}>
                        Empowering students through quality education, innovation, and character building since 1985.
                    </p>
                    <div style={{ display: "flex", gap: "12px" }}>
                        {socialLinks.map((social) => {
                            const isHovered = hoveredSocial === social.name;
                            return (
                                <a
                                    key={social.name}
                                    href={social.url}
                                    onMouseEnter={() => setHoveredSocial(social.name)}
                                    onMouseLeave={() => setHoveredSocial(null)}
                                    style={{
                                        width: "36px",
                                        height: "36px",
                                        borderRadius: "50%",
                                        background: isHovered ? "#e13a27" : "rgba(255,255,255,0.08)",
                                        display: "flex",
                                        justifyContent: "center",
                                        alignItems: "center",
                                        fontSize: "1.1rem",
                                        textDecoration: "none",
                                        transition: "all 0.3s ease",
                                        transform: isHovered ? "translateY(-4px)" : "none",
                                        boxShadow: isHovered ? "0 4px 12px rgba(225, 58, 39, 0.3)" : "none"
                                    }}
                                >
                                    {social.icon}
                                </a>
                            );
                        })}
                    </div>
                </div>

                {/* Column 2: Quick Links */}
                <div style={{ textAlign: "left" }}>
                    <h3 style={{
                        color: "white",
                        fontSize: "1.2rem",
                        marginBottom: "20px",
                        fontWeight: "700",
                        position: "relative",
                        paddingBottom: "8px"
                    }}>
                        Quick Links
                        <span style={{
                            position: "absolute",
                            left: 0,
                            bottom: 0,
                            width: "40px",
                            height: "2px",
                            background: "#e13a27"
                        }} />
                    </h3>
                    <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                        {quickLinks.map((link) => {
                            const isHovered = hoveredLink === link;
                            return (
                                <li
                                    key={link}
                                    onClick={() => onNavigate && onNavigate(link)}
                                    onMouseEnter={() => setHoveredLink(link)}
                                    onMouseLeave={() => setHoveredLink(null)}
                                    style={{
                                        cursor: "pointer",
                                        padding: "8px 0",
                                        color: isHovered ? "#e13a27" : "#cbd5e1",
                                        transition: "all 0.2s ease",
                                        transform: isHovered ? "translateX(6px)" : "none",
                                        fontSize: "0.95rem"
                                    }}
                                >
                                    👉 {link}
                                </li>
                            );
                        })}
                    </ul>
                </div>

                {/* Column 3: Contact Info */}
                <div style={{ textAlign: "left" }}>
                    <h3 style={{
                        color: "white",
                        fontSize: "1.2rem",
                        marginBottom: "20px",
                        fontWeight: "700",
                        position: "relative",
                        paddingBottom: "8px"
                    }}>
                        Get in Touch
                        <span style={{
                            position: "absolute",
                            left: 0,
                            bottom: 0,
                            width: "40px",
                            height: "2px",
                            background: "#e13a27"
                        }} />
                    </h3>
                    <div style={{ display: "flex", flexDirection: "column", gap: "15px", fontSize: "0.95rem" }}>
                        <div style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                            <span style={{ fontSize: "1.2rem" }}>📍</span>
                            <span style={{ color: "#cbd5e1", lineHeight: "1.5" }}>
                                Main Campus, Sector H-11, Islamabad, Pakistan
                            </span>
                        </div>
                        <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                            <span style={{ fontSize: "1.2rem" }}>📞</span>
                            <span style={{ color: "#cbd5e1" }}>+92 300 1234567</span>
                        </div>
                        <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                            <span style={{ fontSize: "1.2rem" }}>✉️</span>
                            <span style={{ color: "#cbd5e1" }}>info@punjabcollege.edu.pk</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Divider Line */}
            <div style={{
                height: "1px",
                background: "rgba(255,255,255,0.08)",
                margin: "30px 0"
            }} />

            {/* Bottom Section */}
            <div
                style={{
                    maxWidth: "1200px",
                    margin: "0 auto",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: "15px",
                    fontSize: "0.85rem",
                    color: "#94a3b8"
                }}
            >
                <p style={{ margin: 0 }}>
                    © 2026 Punjab College. All Rights Reserved.
                </p>
                <div style={{ display: "flex", gap: "20px" }}>
                    <a href="#" style={{ color: "#94a3b8", textDecoration: "none", transition: "color 0.2s" }} onMouseEnter={(e) => e.target.style.color = '#e13a27'} onMouseLeave={(e) => e.target.style.color = '#94a3b8'}>Privacy Policy</a>
                    <a href="#" style={{ color: "#94a3b8", textDecoration: "none", transition: "color 0.2s" }} onMouseEnter={(e) => e.target.style.color = '#e13a27'} onMouseLeave={(e) => e.target.style.color = '#94a3b8'}>Terms of Service</a>
                </div>
            </div>
        </footer>
    );
}

export default Footer;