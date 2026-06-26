import { useState } from 'react';

function Contact({ id }) {
    const [selectedCampus, setSelectedCampus] = useState('islamabad');
    const [formState, setFormState] = useState({ name: '', email: '', subject: '', message: '' });
    const [submitStatus, setSubmitStatus] = useState('idle'); // idle, loading, success, error

    const campuses = {
        islamabad: {
            title: "Main Campus, Islamabad",
            address: "Main H-11 Sector, Near Police Lines, Islamabad, Pakistan",
            phone: "+92 51 111-300-200",
            email: "isb.admissions@punjabcollege.edu.pk",
            mapSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13286.07923758231!2d73.0183!3d33.6425!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38dfbe680f4fcf77%3A0xea2153288a7c2b36!2sH-11%2C%20Islamabad%2C%20Pakistan!5e0!3m2!1sen!2s!4v1655000000000!5m2!1sen!2s"
        },
        lahore: {
            title: "Main Campus, Lahore",
            address: "1-Canal Bank Road, Near Harbanspura Interchange, Lahore, Pakistan",
            phone: "+92 42 111-300-200",
            email: "lhr.admissions@punjabcollege.edu.pk",
            mapSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3400.123456789012!2d74.3567!3d31.5543!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39190123456789ab%3A0x1234567890abcdef!2sCanal%20Bank%20Rd%2C%20Lahore%2C%20Pakistan!5e0!3m2!1sen!2s!4v1655000000000!5m2!1sen!2s"
        },
        karachi: {
            title: "Main Campus, Karachi",
            address: "Plot ST-3, Sector 15, Korangi Industrial Area, Karachi, Pakistan",
            phone: "+92 21 111-300-200",
            email: "khi.admissions@punjabcollege.edu.pk",
            mapSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14480.123456789012!2d67.1234!3d24.8567!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33123456789ab%3A0x1234567890abcdef!2sKorangi%20Industrial%20Area%2C%20Karachi%2C%20Pakistan!5e0!3m2!1sen!2s!4v1655000000000!5m2!1sen!2s"
        }
    };

    const handleFormSubmit = (e) => {
        e.preventDefault();
        if (!formState.name || !formState.email || !formState.message) {
            setSubmitStatus('error');
            return;
        }

        setSubmitStatus('loading');
        // Simulate database message sending
        setTimeout(() => {
            setSubmitStatus('success');
            setFormState({ name: '', email: '', subject: '', message: '' });
        }, 1200);
    };

    const currentInfo = campuses[selectedCampus];

    return (
        <section
            id={id}
            style={{
                padding: "100px 20px",
                background: "var(--bg, #ffffff)",
                fontFamily: "'Outfit', sans-serif"
            }}
        >
            <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
                {/* Section Header */}
                <div style={{ textAlign: "center", marginBottom: "60px" }}>
                    <span style={{
                        background: "var(--accent-bg)",
                        color: "var(--accent)",
                        padding: "6px 16px",
                        borderRadius: "20px",
                        fontSize: "0.85rem",
                        fontWeight: "700",
                        textTransform: "uppercase",
                        letterSpacing: "1px",
                        display: "inline-block",
                        marginBottom: "15px",
                        border: "1px solid var(--accent-border)"
                    }}>
                        📞 Get In Touch
                    </span>
                    <h2 style={{
                        fontSize: "3rem",
                        fontWeight: "800",
                        color: "var(--text-h)",
                        margin: "0 0 20px 0",
                        letterSpacing: "-1px"
                    }}>
                        Contact Punjab College
                    </h2>
                    <p style={{
                        maxWidth: "750px",
                        margin: "0 auto",
                        fontSize: "1.1rem",
                        lineHeight: "1.75",
                        color: "var(--text)"
                    }}>
                        Have questions about enrollment, fee structures, or campus environments? Reach out using our secure message console or call our branch offices directly.
                    </p>
                </div>

                {/* Campus Branch Selector Buttons */}
                <div style={{
                    display: "flex",
                    justifyContent: "center",
                    gap: "12px",
                    marginBottom: "50px",
                    flexWrap: "wrap"
                }}>
                    {Object.keys(campuses).map(campusKey => (
                        <button
                            key={campusKey}
                            onClick={() => setSelectedCampus(campusKey)}
                            style={{
                                padding: "10px 24px",
                                background: selectedCampus === campusKey ? "var(--primary, #1e1b4b)" : "var(--bg-alt)",
                                color: selectedCampus === campusKey ? "white" : "var(--text)",
                                border: "1px solid var(--border)",
                                borderRadius: "30px",
                                fontWeight: "700",
                                fontSize: "0.95rem",
                                cursor: "pointer",
                                transition: "all 0.3s ease",
                                textTransform: "capitalize"
                            }}
                        >
                            📍 {campusKey}
                        </button>
                    ))}
                </div>

                {/* Layout Grid: Details on Left, Message Console on Right */}
                <div style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
                    gap: "50px",
                    alignItems: "stretch",
                    textAlign: "left"
                }}>
                    {/* Left Column: Branch Info & Map Placeholder */}
                    <div style={{ display: "flex", flexDirection: "column", gap: "25px" }}>
                        <div style={{
                            background: "var(--bg-alt)",
                            padding: "30px",
                            borderRadius: "20px",
                            border: "1px solid var(--border)"
                        }}>
                            <h3 style={{ fontSize: "1.4rem", color: "var(--text-h)", fontWeight: "800", marginBottom: "20px" }}>
                                {currentInfo.title}
                            </h3>

                            <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
                                <div style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                                    <span style={{ fontSize: "1.3rem" }}>📍</span>
                                    <div>
                                        <strong>Campus Address:</strong>
                                        <p style={{ margin: "4px 0 0 0", fontSize: "0.9rem", color: "var(--text)" }}>{currentInfo.address}</p>
                                    </div>
                                </div>
                                <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                                    <span style={{ fontSize: "1.3rem" }}>📞</span>
                                    <div>
                                        <strong>Phone Helpline:</strong>
                                        <p style={{ margin: "2px 0 0 0", fontSize: "0.9rem", color: "var(--text)" }}>{currentInfo.phone}</p>
                                    </div>
                                </div>
                                <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                                    <span style={{ fontSize: "1.3rem" }}>✉️</span>
                                    <div>
                                        <strong>Direct Email:</strong>
                                        <p style={{ margin: "2px 0 0 0", fontSize: "0.9rem", color: "var(--text)" }}>{currentInfo.email}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Interactive map display container */}
                        <div style={{
                            flex: 1,
                            minHeight: "220px",
                            borderRadius: "20px",
                            overflow: "hidden",
                            border: "1px solid var(--border)",
                            boxShadow: "var(--shadow-sm)",
                            background: "#e2e8f0"
                        }}>
                            <iframe 
                                src={currentInfo.mapSrc}
                                width="100%" 
                                height="100%" 
                                style={{ border: 0, minHeight: "220px" }} 
                                allowFullScreen="" 
                                loading="lazy"
                                title="Campus Map"
                            />
                        </div>
                    </div>

                    {/* Right Column: Secure Contact Message Console */}
                    <div style={{
                        background: "white",
                        padding: "40px",
                        borderRadius: "24px",
                        boxShadow: "var(--shadow)",
                        border: "1px solid var(--border)",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between"
                    }}>
                        {submitStatus === 'success' ? (
                            <div style={{ textAlign: "center", padding: "50px 0", animation: "fadeIn 0.5s ease" }}>
                                <div style={{ fontSize: "4rem", marginBottom: "20px" }}>✉️</div>
                                <h3 style={{ color: "var(--text-h)", fontSize: "1.6rem", fontWeight: "800", marginBottom: "10px" }}>Message Dispatched!</h3>
                                <p style={{ color: "var(--text)", fontSize: "0.95rem", lineHeight: "1.5", marginBottom: "25px" }}>
                                    Thank you for writing to Punjab College. A representative from the <strong>{currentInfo.title}</strong> will review and contact you shortly.
                                </p>
                                <button
                                    onClick={() => setSubmitStatus('idle')}
                                    style={{
                                        background: "var(--primary, #1e1b4b)",
                                        color: "white",
                                        border: "none",
                                        padding: "10px 24px",
                                        borderRadius: "20px",
                                        fontWeight: "700",
                                        cursor: "pointer"
                                    }}
                                >
                                    Write Another Message
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleFormSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                                <div>
                                    <h3 style={{ margin: "0 0 5px 0", fontSize: "1.4rem", color: "var(--text-h)", fontWeight: "800" }}>Send a Quick Inquiry</h3>
                                    <p style={{ margin: 0, color: "var(--text)", fontSize: "0.85rem" }}>Fill in details to email the admissions desk directly.</p>
                                </div>

                                <div>
                                    <label style={{ display: "block", fontSize: "0.85rem", fontWeight: "700", marginBottom: "6px", color: "var(--text-h)" }}>Full Name *</label>
                                    <input
                                        type="text"
                                        required
                                        value={formState.name}
                                        onChange={e => setFormState({ ...formState, name: e.target.value })}
                                        placeholder="e.g. Ali Khan"
                                        style={{
                                            width: "100%",
                                            boxSizing: "border-box",
                                            padding: "12px 16px",
                                            borderRadius: "10px",
                                            border: "1px solid var(--border)",
                                            outline: "none",
                                            fontSize: "0.9rem",
                                            fontFamily: "inherit"
                                        }}
                                    />
                                </div>

                                <div>
                                    <label style={{ display: "block", fontSize: "0.85rem", fontWeight: "700", marginBottom: "6px", color: "var(--text-h)" }}>Email Address *</label>
                                    <input
                                        type="email"
                                        required
                                        value={formState.email}
                                        onChange={e => setFormState({ ...formState, email: e.target.value })}
                                        placeholder="yourname@example.com"
                                        style={{
                                            width: "100%",
                                            boxSizing: "border-box",
                                            padding: "12px 16px",
                                            borderRadius: "10px",
                                            border: "1px solid var(--border)",
                                            outline: "none",
                                            fontSize: "0.9rem",
                                            fontFamily: "inherit"
                                        }}
                                    />
                                </div>

                                <div>
                                    <label style={{ display: "block", fontSize: "0.85rem", fontWeight: "700", marginBottom: "6px", color: "var(--text-h)" }}>Subject</label>
                                    <input
                                        type="text"
                                        value={formState.subject}
                                        onChange={e => setFormState({ ...formState, subject: e.target.value })}
                                        placeholder="e.g. BSCS Fee Structure query"
                                        style={{
                                            width: "100%",
                                            boxSizing: "border-box",
                                            padding: "12px 16px",
                                            borderRadius: "10px",
                                            border: "1px solid var(--border)",
                                            outline: "none",
                                            fontSize: "0.9rem",
                                            fontFamily: "inherit"
                                        }}
                                    />
                                </div>

                                <div>
                                    <label style={{ display: "block", fontSize: "0.85rem", fontWeight: "700", marginBottom: "6px", color: "var(--text-h)" }}>Your Message *</label>
                                    <textarea
                                        required
                                        rows="4"
                                        value={formState.message}
                                        onChange={e => setFormState({ ...formState, message: e.target.value })}
                                        placeholder="Write your details or question here..."
                                        style={{
                                            width: "100%",
                                            boxSizing: "border-box",
                                            padding: "12px 16px",
                                            borderRadius: "10px",
                                            border: "1px solid var(--border)",
                                            outline: "none",
                                            fontSize: "0.9rem",
                                            fontFamily: "inherit",
                                            resize: "vertical"
                                        }}
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={submitStatus === 'loading'}
                                    style={{
                                        background: "linear-gradient(135deg, #e13a27 0%, #b82216 100%)",
                                        color: "white",
                                        border: "none",
                                        padding: "14px",
                                        borderRadius: "10px",
                                        fontWeight: "700",
                                        fontSize: "0.95rem",
                                        cursor: submitStatus === 'loading' ? "not-allowed" : "pointer",
                                        transition: "all 0.3s ease",
                                        boxShadow: "0 4px 15px rgba(225, 58, 39, 0.2)"
                                    }}
                                >
                                    {submitStatus === 'loading' ? 'Dispatching Message...' : 'Send Message'}
                                </button>

                                {submitStatus === 'error' && (
                                    <div style={{ color: "#dc2626", fontSize: "0.85rem", background: "rgba(220,38,38,0.05)", padding: "10px", borderRadius: "8px", border: "1px solid rgba(220,38,38,0.2)" }}>
                                        ⚠️ Please fill in all required (*) fields correctly.
                                    </div>
                                )}
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Contact;