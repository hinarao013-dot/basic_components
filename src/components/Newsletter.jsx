import { useState } from 'react';

function Newsletter() {
    const [email, setEmail] = useState('');
    const [status, setStatus] = useState('idle'); // idle, loading, success, error
    const [errorMessage, setErrorMessage] = useState('');
    const [preferences, setPreferences] = useState({
        academics: true,
        events: true,
        admissions: false
    });
    const [buttonHovered, setButtonHovered] = useState(false);
    const [inputFocused, setInputFocused] = useState(false);

    const handleSubscribe = (e) => {
        e.preventDefault();

        if (!email) {
            setStatus('error');
            setErrorMessage('Please enter your email address.');
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            setStatus('error');
            setErrorMessage('Please enter a valid email address.');
            return;
        }

        setStatus('loading');

        // Simulate API call with timeout
        setTimeout(() => {
            setStatus('success');
            setEmail('');
        }, 1500);
    };

    const togglePreference = (pref) => {
        setPreferences(prev => ({
            ...prev,
            [pref]: !prev[pref]
        }));
    };

    const perks = [
        { icon: "⚡", title: "Instant Alerts", desc: "Get notifications about exams, results, and sudden schedule changes." },
        { icon: "🎉", title: "Campus Events", desc: "Never miss seminars, sports galas, and cultural festivals." },
        { icon: "📝", title: "Admission Guides", desc: "Receive merit lists, scholarship alerts, and step-by-step guidance." }
    ];

    return (
        <section
            style={{
                background: "#f0f4f8",
                padding: "80px 20px",
                fontFamily: "Inter, system-ui, sans-serif",
                position: "relative",
                overflow: "hidden"
            }}
        >
            {/* Custom keyframes & styles injected for rich animations */}
            <style>{`
                @keyframes floatEffect {
                    0% { transform: translateY(0px); }
                    50% { transform: translateY(-10px); }
                    100% { transform: translateY(0px); }
                }
                @keyframes pulseGlow {
                    0% { box-shadow: 0 0 0 0 rgba(255, 183, 3, 0.4); }
                    70% { box-shadow: 0 0 0 10px rgba(255, 183, 3, 0); }
                    100% { box-shadow: 0 0 0 0 rgba(255, 183, 3, 0); }
                }
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(15px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .floating-shape-1 {
                    animation: floatEffect 6s ease-in-out infinite;
                }
                .floating-shape-2 {
                    animation: floatEffect 8s ease-in-out infinite 1s;
                }
            `}</style>

            {/* Decorative background vectors */}
            <div
                className="floating-shape-1"
                style={{
                    position: "absolute",
                    top: "10%",
                    left: "5%",
                    width: "80px",
                    height: "80px",
                    borderRadius: "50%",
                    background: "radial-gradient(circle, rgba(0, 51, 102, 0.08) 0%, rgba(0, 51, 102, 0) 70%)",
                    pointerEvents: "none"
                }}
            />
            <div
                className="floating-shape-2"
                style={{
                    position: "absolute",
                    bottom: "10%",
                    right: "5%",
                    width: "120px",
                    height: "120px",
                    borderRadius: "50%",
                    background: "radial-gradient(circle, rgba(255, 183, 3, 0.1) 0%, rgba(255, 183, 3, 0) 70%)",
                    pointerEvents: "none"
                }}
            />

            <div
                style={{
                    maxWidth: "1100px",
                    margin: "0 auto",
                    background: "linear-gradient(135deg, #356696ff 0%, #05255aff 100%)",
                    borderRadius: "30px",
                    boxShadow: "0 20px 40px rgba(0, 34, 68, 0.25)",
                    color: "white",
                    padding: "60px 50px",
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
                    gap: "50px",
                    alignItems: "center",
                    position: "relative",
                    zIndex: 2,
                    border: "1px solid rgba(255, 255, 255, 0.1)",
                    animation: "fadeIn 0.8s ease-out"
                }}
            >
                {/* Left Column: Value Proposition */}
                <div>
                    <span
                        style={{
                            background: "rgba(255, 183, 3, 0.15)",
                            color: "#ffb703",
                            padding: "6px 16px",
                            borderRadius: "20px",
                            fontSize: "0.85rem",
                            fontWeight: "bold",
                            textTransform: "uppercase",
                            letterSpacing: "1px",
                            display: "inline-block",
                            marginBottom: "20px",
                            border: "1px solid rgba(255, 183, 3, 0.3)"
                        }}
                    >
                        🎓 Stay Informed
                    </span>

                    <h2
                        style={{
                            fontSize: "2.5rem",
                            fontWeight: "800",
                            lineHeight: "1.2",
                            marginBottom: "20px",
                            background: "linear-gradient(to right, #ffffff, #e2e8f0)",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent"
                        }}
                    >
                        Join Our Student & Parent Newsletter
                    </h2>

                    <p
                        style={{
                            color: "#94a3b8",
                            fontSize: "1.05rem",
                            lineHeight: "1.6",
                            marginBottom: "35px"
                        }}
                    >
                        Subscribe to get real-time alerts and campus publications. No spam, unsubscribe anytime.
                    </p>

                    {/* Perks List */}
                    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                        {perks.map((perk, index) => (
                            <div key={index} style={{ display: "flex", gap: "15px", alignItems: "flex-start" }}>
                                <div
                                    style={{
                                        fontSize: "1.25rem",
                                        background: "rgba(255, 255, 255, 0.08)",
                                        width: "40px",
                                        height: "40px",
                                        borderRadius: "10px",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        flexShrink: 0
                                    }}
                                >
                                    {perk.icon}
                                </div>
                                <div>
                                    <h4 style={{ margin: "0 0 4px 0", color: "#fcfcfcff", fontSize: "1rem", fontWeight: "600" }}>
                                        {perk.title}
                                    </h4>
                                    <p style={{ margin: 0, color: "#64748b", fontSize: "0.9rem", lineHeight: "1.4" }}>
                                        {perk.desc}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right Column: Interaction Form */}
                <div
                    style={{
                        background: "rgba(255, 255, 255, 0.03)",
                        padding: "40px 30px",
                        borderRadius: "24px",
                        border: "1px solid rgba(255, 255, 255, 0.06)",
                        boxShadow: "inset 0 1px 1px rgba(255, 255, 255, 0.1)"
                    }}
                >
                    {status === 'success' ? (
                        <div
                            style={{
                                textAlign: "center",
                                padding: "20px 10px",
                                animation: "fadeIn 0.5s ease-out"
                            }}
                        >
                            <div
                                style={{
                                    fontSize: "3.5rem",
                                    marginBottom: "15px",
                                    filter: "drop-shadow(0 4px 8px rgba(52, 211, 153, 0.3))"
                                }}
                            >
                                🎉
                            </div>
                            <h3 style={{ color: "#34d399", fontSize: "1.5rem", fontWeight: "700", marginBottom: "10px" }}>
                                You're Subscribed!
                            </h3>
                            <p style={{ color: "#94a3b8", fontSize: "0.95rem", lineHeight: "1.5", marginBottom: "25px" }}>
                                Welcome to the Punjab College family list. We've sent a confirmation details to your inbox.
                            </p>
                            <button
                                onClick={() => setStatus('idle')}
                                style={{
                                    background: "rgba(255, 255, 255, 0.08)",
                                    color: "#fff",
                                    border: "1px solid rgba(255,255,255,0.2)",
                                    padding: "10px 20px",
                                    borderRadius: "10px",
                                    cursor: "pointer",
                                    fontWeight: "600",
                                    fontSize: "0.9rem",
                                    transition: "0.2s"
                                }}
                                onMouseEnter={(e) => e.target.style.background = "rgba(255, 255, 255, 0.15)"}
                                onMouseLeave={(e) => e.target.style.background = "rgba(255, 255, 255, 0.08)"}
                            >
                                Subscribe another email
                            </button>
                        </div>
                    ) : (
                        <form onSubmit={handleSubscribe} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                            <div>
                                <h3 style={{ margin: "0 0 8px 0", fontSize: "1.2rem", fontWeight: "600" }}>
                                    Join the Newsletter List
                                </h3>
                                <p style={{ margin: 0, color: "#94a3b8", fontSize: "0.88rem" }}>
                                    Get educational articles & announcement briefings.
                                </p>
                            </div>

                            {/* Email input field */}
                            <div style={{ position: "relative" }}>
                                <input
                                    type="email"
                                    placeholder="yourname@domain.com"
                                    value={email}
                                    onChange={(e) => {
                                        setEmail(e.target.value);
                                        if (status === 'error') setStatus('idle');
                                    }}
                                    onFocus={() => setInputFocused(true)}
                                    onBlur={() => setInputFocused(false)}
                                    style={{
                                        width: "100%",
                                        background: "rgba(255, 255, 255, 0.06)",
                                        border: inputFocused ? "2px solid #ffb703" : "2px solid rgba(255, 255, 255, 0.12)",
                                        padding: "14px 16px",
                                        borderRadius: "12px",
                                        color: "white",
                                        fontSize: "0.95rem",
                                        outline: "none",
                                        fontFamily: "inherit",
                                        boxSizing: "border-box",
                                        transition: "all 0.3s ease",
                                        boxShadow: inputFocused ? "0 0 15px rgba(255, 183, 3, 0.2)" : "none"
                                    }}
                                />
                            </div>

                            {/* Preferences Selector */}
                            <div>
                                <label style={{ display: "block", fontSize: "0.85rem", color: "#94a3b8", marginBottom: "10px", fontWeight: "600" }}>
                                    CHOOSE PREFERENCES:
                                </label>
                                <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                                    {[
                                        { key: 'academics', label: 'Academic Announcements & Results' },
                                        { key: 'events', label: 'Sports & Seminar Events Updates' },
                                        { key: 'admissions', label: 'New Admissions & Scholarships' }
                                    ].map((pref) => (
                                        <div
                                            key={pref.key}
                                            onClick={() => togglePreference(pref.key)}
                                            style={{
                                                display: "flex",
                                                alignItems: "center",
                                                gap: "10px",
                                                background: preferences[pref.key] ? "rgba(255, 183, 3, 0.08)" : "rgba(255, 255, 255, 0.03)",
                                                border: preferences[pref.key] ? "1px solid rgba(255, 183, 3, 0.3)" : "1px solid rgba(255, 255, 255, 0.08)",
                                                padding: "10px 14px",
                                                borderRadius: "10px",
                                                cursor: "pointer",
                                                userSelect: "none",
                                                transition: "all 0.2s"
                                            }}
                                            onMouseEnter={(e) => {
                                                if (!preferences[pref.key]) {
                                                    e.currentTarget.style.border = "1px solid rgba(255, 255, 255, 0.15)";
                                                    e.currentTarget.style.background = "rgba(255, 255, 255, 0.06)";
                                                }
                                            }}
                                            onMouseLeave={(e) => {
                                                if (!preferences[pref.key]) {
                                                    e.currentTarget.style.border = "1px solid rgba(255, 255, 255, 0.08)";
                                                    e.currentTarget.style.background = "rgba(255, 255, 255, 0.03)";
                                                }
                                            }}
                                        >
                                            <span style={{
                                                width: "16px",
                                                height: "16px",
                                                borderRadius: "4px",
                                                border: preferences[pref.key] ? "none" : "2px solid rgba(255,255,255,0.4)",
                                                background: preferences[pref.key] ? "#ffb703" : "transparent",
                                                display: "inline-flex",
                                                alignItems: "center",
                                                justifyContent: "center",
                                                color: "#050d1a",
                                                fontSize: "10px",
                                                fontWeight: "bold"
                                            }}>
                                                {preferences[pref.key] && "✓"}
                                            </span>
                                            <span style={{ fontSize: "0.85rem", color: preferences[pref.key] ? "#fff" : "#94a3b8" }}>
                                                {pref.label}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Submit Button */}
                            <button
                                type="submit"
                                onMouseEnter={() => setButtonHovered(true)}
                                onMouseLeave={() => setButtonHovered(false)}
                                disabled={status === 'loading'}
                                style={{
                                    width: "100%",
                                    background: buttonHovered ? "#ffc229" : "#ffb703",
                                    color: "#050d1a",
                                    border: "none",
                                    padding: "14px",
                                    borderRadius: "12px",
                                    fontSize: "1rem",
                                    fontWeight: "bold",
                                    cursor: status === 'loading' ? "not-allowed" : "pointer",
                                    transition: "all 0.3s ease",
                                    boxShadow: buttonHovered && status !== 'loading'
                                        ? "0 8px 24px rgba(255, 183, 3, 0.3)"
                                        : "none",
                                    transform: buttonHovered && status !== 'loading' ? "translateY(-2px)" : "none",
                                    animation: status === 'loading' ? "none" : "pulseGlow 2s infinite"
                                }}
                            >
                                {status === 'loading' ? 'Subscribing...' : 'Get Updates Now'}
                            </button>

                            {status === 'error' && (
                                <div
                                    style={{
                                        color: "#f87171",
                                        fontSize: "0.85rem",
                                        display: "flex",
                                        alignItems: "center",
                                        gap: "6px",
                                        padding: "8px 12px",
                                        background: "rgba(248, 113, 113, 0.1)",
                                        border: "1px solid rgba(248, 113, 113, 0.2)",
                                        borderRadius: "8px",
                                        animation: "fadeIn 0.3s"
                                    }}
                                >
                                    ⚠️ <span>{errorMessage}</span>
                                </div>
                            )}
                        </form>
                    )}
                </div>
            </div>
        </section>
    );
}

export default Newsletter;
