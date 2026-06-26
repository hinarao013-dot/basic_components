import { useState } from 'react';

function Departments({ id }) {
    const [selectedDept, setSelectedDept] = useState(null);

    const departments = [
        {
            id: "cs",
            icon: "💻",
            title: "Computer Science",
            desc: "Explore programming, AI, web development, and cutting-edge software paradigms.",
            facultyCount: "45+ Ph.D. & M.Phil Professors",
            labs: "6 High-Performance Computing Labs, AI Research Hub",
            courses: ["Introduction to AI", "Data Structures & Algorithms", "Full Stack Development", "Mobile App Development"],
            careers: ["Software Engineer", "AI Specialist", "Database Administrator", "Data Scientist"]
        },
        {
            id: "se",
            icon: "⚙️",
            title: "Software Engineering",
            desc: "Learn software design patterns, testing, agile project management, and development frameworks.",
            facultyCount: "38+ Experienced Industry Professionals",
            labs: "Software Design Lab, Cloud Computing Sandbox",
            courses: ["Software Architecture", "Agile Project Management", "QA & Automated Testing", "DevOps Engineering"],
            careers: ["DevOps Engineer", "QA Specialist", "Project Manager", "Solutions Architect"]
        },
        {
            id: "ba",
            icon: "📊",
            title: "Business Administration",
            desc: "Develop leadership, digital marketing, strategic corporate finance, and entrepreneurship skills.",
            facultyCount: "25+ Corporate Leaders & HOD Mentors",
            labs: "Simulated Stock Exchange Room, Business Incubation Center",
            courses: ["Digital Marketing", "Financial Management", "Entrepreneurship", "Organizational Behavior"],
            careers: ["Marketing Executive", "Financial Analyst", "Business Consultant", "Entrepreneur"]
        },
        {
            id: "it",
            icon: "🌐",
            title: "Information Technology",
            desc: "Master system administration, cyber security, networking protocols, and cloud architecture.",
            facultyCount: "30+ Cisco & AWS Certified Instructors",
            labs: "CISCO Networking Lab, Hardware & IoT Lab",
            courses: ["Network Security", "Cloud Infrastructure (AWS/Azure)", "Cybersecurity Principles", "System Admin"],
            careers: ["Cybersecurity Specialist", "Network Engineer", "Cloud Consultant", "IT Support Manager"]
        }
    ];

    return (
        <section
            id={id}
            style={{
                padding: "100px 20px",
                background: "linear-gradient(135deg, #090a0f 0%, #1e1b4b 100%)",
                color: "white",
                textAlign: "center",
                position: "relative",
                overflow: "hidden"
            }}
        >
            <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
                {/* Decorative glow shape */}
                <div style={{
                    position: "absolute",
                    top: "-10%",
                    left: "-10%",
                    width: "400px",
                    height: "400px",
                    borderRadius: "50%",
                    background: "radial-gradient(circle, rgba(225, 58, 39, 0.1) 0%, rgba(225, 58, 39, 0) 70%)",
                    pointerEvents: "none"
                }} />

                <div style={{
                    position: "absolute",
                    bottom: "-10%",
                    right: "-10%",
                    width: "450px",
                    height: "450px",
                    borderRadius: "50%",
                    background: "radial-gradient(circle, rgba(255, 183, 3, 0.08) 0%, rgba(255, 183, 3, 0) 70%)",
                    pointerEvents: "none"
                }} />

                {/* Section Header */}
                <div style={{ textAlign: "center", marginBottom: "60px", position: "relative", zIndex: 2 }}>
                    <span style={{
                        background: "rgba(255, 255, 255, 0.08)",
                        color: "#ffb703",
                        padding: "6px 16px",
                        borderRadius: "20px",
                        fontSize: "0.85rem",
                        fontWeight: "700",
                        textTransform: "uppercase",
                        letterSpacing: "1px",
                        display: "inline-block",
                        marginBottom: "15px",
                        border: "1px solid rgba(255, 183, 3, 0.3)"
                    }}>
                        🏢 Academic Divisions
                    </span>
                    <h2 style={{
                        fontSize: "3rem",
                        fontWeight: "800",
                        color: "white",
                        margin: "0 0 20px 0",
                        letterSpacing: "-1px"
                    }}>
                        Our Specialized Departments
                    </h2>
                    <p style={{
                        maxWidth: "750px",
                        margin: "0 auto",
                        fontSize: "1.1rem",
                        lineHeight: "1.75",
                        color: "#cbd5e1"
                    }}>
                        Every department at Punjab College is led by distinguished faculty and equipped with world-class facilities to offer industry-aligned learning experiences.
                    </p>
                </div>

                {/* Grid layout */}
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                        gap: "30px",
                        position: "relative",
                        zIndex: 2,
                        marginBottom: "50px"
                    }}
                >
                    {departments.map((dept, index) => (
                        <div
                            key={index}
                            style={{
                                background: "rgba(255, 255, 255, 0.04)",
                                backdropFilter: "blur(12px)",
                                WebkitBackdropFilter: "blur(12px)",
                                border: "1px solid rgba(255, 255, 255, 0.1)",
                                borderRadius: "24px",
                                padding: "40px 30px",
                                transition: "all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
                                cursor: "pointer",
                                textAlign: "left",
                                display: "flex",
                                flexDirection: "column",
                                justifyContent: "space-between",
                                boxShadow: "0 10px 30px rgba(0,0,0,0.15)"
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = "translateY(-10px)";
                                e.currentTarget.style.background = "rgba(255, 255, 255, 0.08)";
                                e.currentTarget.style.borderColor = "var(--gold, #ffb703)";
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = "translateY(0)";
                                e.currentTarget.style.background = "rgba(255, 255, 255, 0.04)";
                                e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.1)";
                            }}
                            onClick={() => setSelectedDept(dept)}
                        >
                            <div>
                                <div style={{ fontSize: "3.5rem", marginBottom: "20px" }}>{dept.icon}</div>
                                <h3 style={{ fontSize: "1.4rem", fontWeight: "700", marginBottom: "15px", color: "white" }}>
                                    {dept.title}
                                </h3>
                                <p style={{ fontSize: "0.95rem", color: "#cbd5e1", lineHeight: "1.6", margin: 0 }}>
                                    {dept.desc}
                                </p>
                            </div>

                            <button
                                style={{
                                    marginTop: "25px",
                                    padding: "12px 24px",
                                    background: "transparent",
                                    color: "#ffb703",
                                    border: "1px solid #ffb703",
                                    borderRadius: "30px",
                                    fontWeight: "700",
                                    fontSize: "0.85rem",
                                    cursor: "pointer",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    gap: "8px",
                                    transition: "all 0.3s ease",
                                    textTransform: "uppercase"
                                }}
                                onMouseEnter={(e) => {
                                    e.target.style.background = "#ffb703";
                                    e.target.style.color = "#090a0f";
                                }}
                                onMouseLeave={(e) => {
                                    e.target.style.background = "transparent";
                                    e.target.style.color = "#ffb703";
                                }}
                            >
                                <span>Learn Details</span>
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                                    <line x1="5" y1="12" x2="19" y2="12" />
                                    <polyline points="12 5 19 12 12 19" />
                                </svg>
                            </button>
                        </div>
                    ))}
                </div>

                {/* Expandable detailed drawer panel */}
                {selectedDept && (
                    <div style={{
                        background: "rgba(255,255,255,0.06)",
                        border: "2px solid rgba(255, 183, 3, 0.4)",
                        borderRadius: "24px",
                        padding: "35px",
                        textAlign: "left",
                        marginTop: "40px",
                        animation: "fadeIn 0.5s ease",
                        position: "relative",
                        zIndex: 3
                    }}>
                        <button
                            onClick={() => setSelectedDept(null)}
                            style={{
                                position: "absolute",
                                top: "20px",
                                right: "20px",
                                background: "rgba(255,255,255,0.1)",
                                border: "none",
                                color: "white",
                                width: "32px",
                                height: "32px",
                                borderRadius: "50%",
                                cursor: "pointer",
                                fontWeight: "bold"
                            }}
                        >
                            ✕
                        </button>
                        
                        <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
                            <h3 style={{ fontSize: "1.8rem", fontWeight: "800", color: "#ffb703", margin: 0 }}>
                                {selectedDept.icon} {selectedDept.title} Resources
                            </h3>
                            <span style={{ fontSize: "0.85rem", background: "rgba(255,255,255,0.1)", padding: "5px 12px", borderRadius: "12px", color: "#e2e8f0" }}>
                                Faculty: {selectedDept.facultyCount}
                            </span>
                        </div>

                        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "30px" }}>
                            {/* Labs & Infrastructure */}
                            <div>
                                <h4 style={{ color: "white", fontSize: "1.1rem", borderBottom: "1px solid rgba(255,255,255,0.1)", paddingBottom: "8px", margin: "0 0 12px 0" }}>
                                    🔬 Infrastructure & Research
                                </h4>
                                <p style={{ fontSize: "0.9rem", color: "#cbd5e1", lineHeight: "1.6" }}>
                                    {selectedDept.labs}
                                </p>
                                
                                <h4 style={{ color: "white", fontSize: "1.1rem", borderBottom: "1px solid rgba(255,255,255,0.1)", paddingBottom: "8px", margin: "20px 0 12px 0" }}>
                                    💼 Career Pathways
                                </h4>
                                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                                    {selectedDept.careers.map((career, i) => (
                                        <span key={i} style={{ background: "rgba(225,58,39,0.15)", border: "1px solid rgba(225,58,39,0.3)", borderRadius: "8px", padding: "4px 10px", fontSize: "0.8rem", color: "#fca5a5" }}>
                                            {career}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Syllabus / Key Courses */}
                            <div>
                                <h4 style={{ color: "white", fontSize: "1.1rem", borderBottom: "1px solid rgba(255,255,255,0.1)", paddingBottom: "8px", margin: "0 0 12px 0" }}>
                                    📚 Key Courses Taught
                                </h4>
                                <ul style={{ listStyleType: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "10px" }}>
                                    {selectedDept.courses.map((course, i) => (
                                        <li key={i} style={{ fontSize: "0.9rem", color: "#cbd5e1", display: "flex", alignItems: "center", gap: "10px" }}>
                                            <span style={{ color: "#ffb703" }}>✔</span> {course}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                )}
            </div>
            
            <style>{`
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(15px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>
        </section>
    );
}

export default Departments;