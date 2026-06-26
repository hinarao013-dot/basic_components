import { useState } from 'react';

function Courses({ id, onNavigate }) {
    const [activeTab, setActiveTab] = useState('all');

    const courses = [
        {
            title: "BS Computer Science",
            category: "computing",
            duration: "4 Years (8 Semesters)",
            icon: "💻",
            description: "Study software development, Artificial Intelligence, machine learning algorithms, database engines, and full-stack web platforms.",
            eligibility: "Intermediate Pre-Engineering / ICS / A-Level with Math. Minimum 50% marks.",
            curriculum: ["Artificial Intelligence", "Object-Oriented Programming", "Theory of Automata", "Database Systems"]
        },
        {
            title: "BS Software Engineering",
            category: "computing",
            duration: "4 Years (8 Semesters)",
            icon: "⚙️",
            description: "Master clean software architecture design, advanced programming, automated testing suites, and agile project development methods.",
            eligibility: "Intermediate Pre-Engineering / ICS / A-Level with Math. Minimum 50% marks.",
            curriculum: ["Software Architecture & Design", "Software Quality Assurance", "Agile Methodologies", "Design Patterns"]
        },
        {
            title: "BS Information Technology",
            category: "computing",
            duration: "4 Years (8 Semesters)",
            icon: "🌐",
            description: "Understand computer network systems, cloud computing infrastructure (AWS/Azure), enterprise cybersecurity, and IT strategy.",
            eligibility: "Intermediate / ICS / F.Sc / A-Level or equivalent. Minimum 50% marks.",
            curriculum: ["Cloud Computing", "Network Administration", "Information Security", "Web Technologies"]
        },
        {
            title: "Bachelor of Business Administration (BBA)",
            category: "management",
            duration: "4 Years (8 Semesters)",
            icon: "📈",
            description: "Acquire executive skills in strategic financial markets, corporate marketing, digital entrepreneurship, and organizational management.",
            eligibility: "Intermediate / A-Level or equivalent. Minimum 45% marks in previous examinations.",
            curriculum: ["Strategic Management", "Corporate Finance", "Consumer Behavior", "Digital Entrepreneurship"]
        },
        {
            title: "BS Electrical Engineering",
            category: "engineering",
            duration: "4 Years (8 Semesters)",
            icon: "🔌",
            description: "Study power systems, signal processing, electrical machines, embedded microcontrollers, and modern automation control setups.",
            eligibility: "Intermediate Pre-Engineering (Math, Physics, Chemistry) or equivalent. Minimum 60% marks.",
            curriculum: ["Microprocessor Systems", "Power Transmission & Distribution", "Control Engineering", "Digital Signal Processing"]
        }
    ];

    const filteredCourses = activeTab === 'all' 
        ? courses 
        : courses.filter(c => c.category === activeTab);

    return (
        <section
            id={id}
            style={{
                padding: "100px 20px",
                background: "var(--bg-alt, #f8fafc)",
                fontFamily: "'Outfit', sans-serif"
            }}
        >
            <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
                {/* Section Header */}
                <div style={{ textAlign: "center", marginBottom: "50px" }}>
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
                        🎓 Degree Portfolios
                    </span>
                    <h2 style={{
                        fontSize: "3rem",
                        fontWeight: "800",
                        color: "var(--text-h)",
                        margin: "0 0 20px 0",
                        letterSpacing: "-1px"
                    }}>
                        Programs Offered
                    </h2>
                    <p style={{
                        maxWidth: "700px",
                        margin: "0 auto",
                        color: "var(--text)",
                        fontSize: "1.1rem"
                    }}>
                        Discover our comprehensive undergraduate curricula. Designed to foster intellectual growth and practical engineering capacity.
                    </p>
                </div>

                {/* Filter Tabs */}
                <div style={{
                    display: "flex",
                    justifyContent: "center",
                    gap: "10px",
                    marginBottom: "40px",
                    flexWrap: "wrap"
                }}>
                    {[
                        { key: 'all', label: 'All Programs' },
                        { key: 'computing', label: 'Computing & IT' },
                        { key: 'management', label: 'Business & Management' },
                        { key: 'engineering', label: 'Engineering' }
                    ].map(tab => (
                        <button
                            key={tab.key}
                            onClick={() => setActiveTab(tab.key)}
                            style={{
                                padding: "10px 25px",
                                background: activeTab === tab.key ? "var(--primary, #1e1b4b)" : "white",
                                color: activeTab === tab.key ? "white" : "var(--text)",
                                border: "1px solid var(--border)",
                                borderRadius: "30px",
                                fontWeight: "700",
                                fontSize: "0.9rem",
                                cursor: "pointer",
                                transition: "all 0.3s ease",
                                boxShadow: activeTab === tab.key ? "var(--shadow-primary)" : "var(--shadow-sm)"
                            }}
                            onMouseEnter={e => {
                                if (activeTab !== tab.key) {
                                    e.target.style.background = "#f1f5f9";
                                }
                            }}
                            onMouseLeave={e => {
                                if (activeTab !== tab.key) {
                                    e.target.style.background = "white";
                                }
                            }}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* Programs List Grid */}
                <div style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "25px"
                }}>
                    {filteredCourses.map((course, index) => (
                        <div
                            key={index}
                            style={{
                                display: "flex",
                                flexWrap: "wrap",
                                background: "white",
                                borderRadius: "24px",
                                padding: "35px",
                                boxShadow: "var(--shadow)",
                                gap: "30px",
                                border: "1px solid var(--border)",
                                textAlign: "left",
                                transition: "all 0.3s ease",
                                position: "relative",
                                overflow: "hidden"
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = "translateY(-4px)";
                                e.currentTarget.style.boxShadow = "var(--shadow-lg)";
                                e.currentTarget.style.borderColor = "rgba(225, 58, 39, 0.2)";
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = "translateY(0)";
                                e.currentTarget.style.boxShadow = "var(--shadow)";
                                e.currentTarget.style.borderColor = "var(--border)";
                            }}
                        >
                            {/* Left Badge */}
                            <div style={{
                                fontSize: "3.5rem",
                                width: "80px",
                                height: "80px",
                                background: "var(--bg-alt)",
                                borderRadius: "20px",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                flexShrink: 0
                            }}>
                                {course.icon}
                            </div>

                            {/* Middle Details */}
                            <div style={{ flex: 1, minWidth: "280px" }}>
                                <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap", marginBottom: "10px" }}>
                                    <h3 style={{ color: "var(--text-h)", fontSize: "1.5rem", fontWeight: "800", margin: 0 }}>
                                        {course.title}
                                    </h3>
                                    <span style={{
                                        background: "rgba(30, 27, 75, 0.08)",
                                        color: "var(--primary, #1e1b4b)",
                                        padding: "4px 12px",
                                        borderRadius: "20px",
                                        fontSize: "0.75rem",
                                        fontWeight: "700"
                                    }}>
                                        {course.duration}
                                    </span>
                                </div>

                                <p style={{ color: "var(--text)", lineHeight: "1.6", fontSize: "0.95rem", marginBottom: "15px" }}>
                                    {course.description}
                                </p>

                                <div style={{ background: "var(--bg-alt)", padding: "12px 18px", borderRadius: "12px", fontSize: "0.85rem" }}>
                                    <strong style={{ color: "var(--text-h)" }}>Eligibility:</strong> <span style={{ color: "var(--text)" }}>{course.eligibility}</span>
                                </div>
                            </div>

                            {/* Right Action Section */}
                            <div style={{
                                display: "flex",
                                flexDirection: "column",
                                justifyContent: "center",
                                alignItems: "flex-end",
                                minWidth: "160px",
                                gap: "10px"
                            }} className="course-action-col">
                                <button
                                    onClick={() => {
                                        if (onNavigate) {
                                            onNavigate('Admissions');
                                        } else {
                                            const admissionSection = document.getElementById('admissions');
                                            if (admissionSection) {
                                                admissionSection.scrollIntoView({ behavior: 'smooth' });
                                            }
                                        }
                                    }}
                                    style={{
                                        background: "linear-gradient(135deg, #e13a27 0%, #b82216 100%)",
                                        color: "white",
                                        border: "none",
                                        padding: "14px 28px",
                                        borderRadius: "30px",
                                        fontWeight: "700",
                                        fontSize: "0.9rem",
                                        cursor: "pointer",
                                        boxShadow: "0 4px 15px rgba(225, 58, 39, 0.2)",
                                        transition: "all 0.3s ease",
                                        width: "100%"
                                    }}
                                    onMouseEnter={e => {
                                        e.target.style.transform = "translateY(-2px)";
                                        e.target.style.boxShadow = "0 6px 20px rgba(225, 58, 39, 0.4)";
                                    }}
                                    onMouseLeave={e => {
                                        e.target.style.transform = "translateY(0)";
                                        e.target.style.boxShadow = "0 4px 15px rgba(225, 58, 39, 0.2)";
                                    }}
                                >
                                    Apply Now
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            
            <style>{`
                @media (max-width: 768px) {
                    .course-action-col {
                        align-items: stretch !important;
                        width: 100% !important;
                    }
                }
            `}</style>
        </section>
    );
}

export default Courses;