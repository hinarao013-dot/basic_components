import { useState } from 'react';

function Portal({ username = "Shahbaz Ahmed" }) {
    const [activeTab, setActiveTab] = useState('overview');

    // Mock student data
    const studentInfo = {
        name: username,
        rollNumber: "PGC-CS-2024-8931",
        program: "BS Computer Science (4th Semester)",
        attendance: 92,
        cgpa: 3.78,
        feeStatus: "Paid",
        outstandingBalance: "0 PKR"
    };

    const notifications = [
        { id: 1, type: "exam", title: "Midterm Examination Date Sheet", date: "June 25, 2026", desc: "The midterm examinations will commence from July 5th. Download datesheet from portal." },
        { id: 2, type: "fee", title: "Semester Fee Clearance", date: "June 18, 2026", desc: "Your tuition fee for Spring 2026 has been successfully processed. Thank you." },
        { id: 3, type: "event", title: "National Tech Competition", date: "June 12, 2026", desc: "Registration is open for the PGC Annual Tech-Fest 2026. Contact CS HOD." }
    ];

    const coursesProgress = [
        { code: "CS-201", name: "Data Structures & Algorithms", grade: "A-", progress: 88, color: "#1e1b4b" },
        { code: "SE-204", name: "Software Engineering Methodology", grade: "A", progress: 94, color: "#dc2626" },
        { code: "CS-206", name: "Database Management Systems", grade: "B+", progress: 82, color: "#ffb703" },
        { code: "MA-210", name: "Linear Algebra & Applications", grade: "A", progress: 91, color: "#10b981" }
    ];

    const admissionSteps = [
        { label: "Application Submitted", status: "completed", desc: "Online form submitted on Oct 12, 2025" },
        { label: "Document Verification", status: "completed", desc: "Academic transcripts verified on Oct 15, 2025" },
        { label: "PGC Entry Test", status: "completed", desc: "Score: 88/100 (Cleared)" },
        { label: "Merit List Placement", status: "completed", desc: "First Merit List (Rank #14)" },
        { label: "Fee Submission & Enrollment", status: "active", desc: "Classes started on Nov 1, 2025" }
    ];

    const renderContent = () => {
        switch (activeTab) {
            case 'overview':
                return (
                    <div style={{ display: "flex", flexDirection: "column", gap: "25px", animation: "fadeIn 0.5s ease" }}>
                        {/* Welcome Banner Card */}
                        <div style={{
                            background: "linear-gradient(135deg, #1e1b4b 0%, #2e2b6f 100%)",
                            color: "white",
                            padding: "35px",
                            borderRadius: "20px",
                            textAlign: "left",
                            position: "relative",
                            overflow: "hidden",
                            boxShadow: "0 10px 25px rgba(30, 27, 75, 0.15)",
                            borderBottom: "4px solid #ffb703"
                        }}>
                            <div style={{ position: "relative", zIndex: 2 }}>
                                <span style={{ background: "rgba(255, 183, 3, 0.2)", color: "#ffb703", padding: "6px 12px", borderRadius: "20px", fontSize: "0.8rem", fontWeight: "bold", textTransform: "uppercase" }}>
                                    Active Student Profile
                                </span>
                                <h2 style={{ fontSize: "2rem", margin: "10px 0 5px 0", color: "#ffffff" }}>Welcome Back, {studentInfo.name}!</h2>
                                <p style={{ margin: 0, color: "#cbd5e1", fontSize: "0.95rem" }}>{studentInfo.program} | Roll No: {studentInfo.rollNumber}</p>
                            </div>
                            <div style={{ position: "absolute", right: "20px", bottom: "-20px", fontSize: "10rem", opacity: 0.1, userSelect: "none" }}>🎓</div>
                        </div>

                        {/* Summary Metrics Grid */}
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "20px" }}>
                            {[
                                { title: "Current CGPA", val: studentInfo.cgpa, sub: "Out of 4.00", icon: "⭐", color: "#1e1b4b" },
                                { title: "Attendance", val: `${studentInfo.attendance}%`, sub: "Requirement: 75%", icon: "📅", color: "#10b981" },
                                { title: "Fee Status", val: studentInfo.feeStatus, sub: "Outstanding: 0 PKR", icon: "💳", color: "#dc2626" }
                            ].map((card, i) => (
                                <div key={i} style={{ background: "white", padding: "20px", borderRadius: "15px", boxShadow: "var(--shadow)", textAlign: "left", borderLeft: `5px solid ${card.color}` }}>
                                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px" }}>
                                        <span style={{ fontSize: "0.9rem", color: "#64748b", fontWeight: "600" }}>{card.title}</span>
                                        <span style={{ fontSize: "1.2rem" }}>{card.icon}</span>
                                    </div>
                                    <h3 style={{ fontSize: "1.8rem", margin: "0 0 5px 0", color: "var(--text-h)", fontWeight: "800" }}>{card.val}</h3>
                                    <p style={{ margin: 0, fontSize: "0.8rem", color: "#94a3b8" }}>{card.sub}</p>
                                </div>
                            ))}
                        </div>

                        {/* Quick notifications & Reminders */}
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "25px", textAlign: "left" }}>
                            {/* Announcements List */}
                            <div style={{ background: "white", padding: "25px", borderRadius: "15px", boxShadow: "var(--shadow)" }}>
                                <h3 style={{ margin: "0 0 20px 0", color: "#1e1b4b", fontSize: "1.2rem", fontWeight: "700", borderBottom: "2px solid #f1f5f9", paddingBottom: "10px" }}>
                                    📢 Latest Campus Announcements
                                </h3>
                                <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
                                    {notifications.map(n => (
                                        <div key={n.id} style={{ paddingBottom: "12px", borderBottom: "1px solid #f1f5f9" }}>
                                            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px" }}>
                                                <span style={{
                                                    fontSize: "0.75rem",
                                                    fontWeight: "bold",
                                                    textTransform: "uppercase",
                                                    padding: "2px 8px",
                                                    borderRadius: "10px",
                                                    background: n.type === 'exam' ? 'rgba(220, 38, 38, 0.1)' : (n.type === 'fee' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(255, 183, 3, 0.1)'),
                                                    color: n.type === 'exam' ? '#dc2626' : (n.type === 'fee' ? '#10b981' : '#b45309')
                                                }}>{n.type}</span>
                                                <span style={{ fontSize: "0.8rem", color: "#94a3b8" }}>{n.date}</span>
                                            </div>
                                            <h4 style={{ margin: "0 0 4px 0", color: "var(--text-h)", fontSize: "0.95rem", fontWeight: "600" }}>{n.title}</h4>
                                            <p style={{ margin: 0, fontSize: "0.85rem", color: "#64748b", lineHeight: "1.4" }}>{n.desc}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Semester Registration Guide */}
                            <div style={{ background: "white", padding: "25px", borderRadius: "15px", boxShadow: "var(--shadow)", display: "flex", flexDirection: "column", justify: "space-between" }}>
                                <div>
                                    <h3 style={{ margin: "0 0 15px 0", color: "#1e1b4b", fontSize: "1.2rem", fontWeight: "700" }}>🔑 Student Portal Utilities</h3>
                                    <p style={{ color: "#64748b", fontSize: "0.9rem", lineHeight: "1.5", marginBottom: "20px" }}>
                                        Access all administrative requests online. Register courses, apply for scholarship renewals, or request transcripts from the university office directly.
                                    </p>
                                    <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                                        {[
                                            "📘 Course Enrollment Request",
                                            "📜 Application for Scholarship Renewal",
                                            "📄 Official Transcript / Degree Request",
                                            "🚌 Transportation & Bus Card Renewal"
                                        ].map((item, index) => (
                                            <div key={index} style={{
                                                padding: "12px",
                                                background: "var(--bg-alt)",
                                                borderRadius: "10px",
                                                fontSize: "0.85rem",
                                                color: "var(--text-h)",
                                                fontWeight: "600",
                                                cursor: "pointer",
                                                transition: "background 0.2s"
                                            }}
                                            onMouseEnter={e => e.target.style.background = "#e2e8f0"}
                                            onMouseLeave={e => e.target.style.background = "var(--bg-alt)"}
                                            >
                                                {item}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                );
            case 'grades':
                return (
                    <div style={{ display: "flex", flexDirection: "column", gap: "25px", animation: "fadeIn 0.5s ease", textAlign: "left" }}>
                        <div style={{ background: "white", padding: "25px", borderRadius: "15px", boxShadow: "var(--shadow)" }}>
                            <h3 style={{ margin: "0 0 8px 0", color: "#1e1b4b", fontSize: "1.4rem", fontWeight: "800" }}>📘 Current Semester Progress</h3>
                            <p style={{ color: "#64748b", fontSize: "0.9rem", margin: "0 0 25px 0" }}>Spring Semester 2026 Academic Report</p>

                            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                                {coursesProgress.map((course, idx) => (
                                    <div key={idx} style={{ background: "var(--bg-alt)", padding: "18px", borderRadius: "12px" }}>
                                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
                                            <div>
                                                <span style={{ fontSize: "0.8rem", fontWeight: "bold", background: "rgba(30, 27, 75, 0.08)", color: "#1e1b4b", padding: "2px 8px", borderRadius: "4px", marginRight: "8px" }}>{course.code}</span>
                                                <span style={{ fontWeight: "700", color: "var(--text-h)", fontSize: "0.95rem" }}>{course.name}</span>
                                            </div>
                                            <div style={{ display: "flex", gap: "15px", alignItems: "center" }}>
                                                <span style={{ fontSize: "0.85rem", color: "#64748b" }}>Grade: <strong>{course.grade}</strong></span>
                                                <span style={{ background: course.color, color: "white", padding: "2px 10px", borderRadius: "20px", fontSize: "0.75rem", fontWeight: "bold" }}>{course.progress}% Completed</span>
                                            </div>
                                        </div>
                                        {/* Progress Bar Container */}
                                        <div style={{ height: "8px", background: "#e2e8f0", borderRadius: "10px", overflow: "hidden" }}>
                                            <div style={{ height: "100%", width: `${course.progress}%`, background: course.color, borderRadius: "10px", transition: "width 0.5s ease" }} />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                );
            case 'admissions':
                return (
                    <div style={{ display: "flex", flexDirection: "column", gap: "25px", animation: "fadeIn 0.5s ease", textAlign: "left" }}>
                        <div style={{ background: "white", padding: "25px", borderRadius: "15px", boxShadow: "var(--shadow)" }}>
                            <h3 style={{ margin: "0 0 10px 0", color: "#1e1b4b", fontSize: "1.4rem", fontWeight: "800" }}>⏱️ Admission Tracker</h3>
                            <p style={{ color: "#64748b", fontSize: "0.9rem", margin: "0 0 30px 0" }}>Check your admission timeline progress details for the session.</p>

                            <div style={{ display: "flex", flexDirection: "column", position: "relative", paddingLeft: "30px", borderLeft: "3px solid #e2e8f0", marginLeft: "15px", gap: "30px" }}>
                                {admissionSteps.map((step, idx) => (
                                    <div key={idx} style={{ position: "relative" }}>
                                        {/* Timeline Node Point */}
                                        <div style={{
                                            position: "absolute",
                                            left: "-42px",
                                            top: "0px",
                                            width: "20px",
                                            height: "20px",
                                            borderRadius: "50%",
                                            background: step.status === 'completed' ? '#10b981' : (step.status === 'active' ? '#ffb703' : '#cbd5e1'),
                                            border: "4px solid white",
                                            boxShadow: "0 0 0 3px rgba(0,0,0,0.05)"
                                        }} />
                                        <h4 style={{ margin: "0 0 4px 0", color: "var(--text-h)", fontSize: "1.05rem", fontWeight: "700" }}>{step.label}</h4>
                                        <p style={{ margin: 0, fontSize: "0.85rem", color: "#64748b" }}>{step.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <div style={{
            display: "flex",
            minHeight: "100%",
            background: "var(--bg-alt, #f8fafc)",
            fontFamily: "'Outfit', sans-serif"
        }}>
            {/* Sidebar Menu inside Portal */}
            <div style={{
                width: "250px",
                background: "white",
                borderRight: "1px solid var(--border)",
                padding: "30px 15px",
                display: "flex",
                flexDirection: "column",
                gap: "8px",
                textAlign: "left"
            }}>
                <div style={{ padding: "0 10px 20px 10px", borderBottom: "1px solid var(--border)", marginBottom: "15px" }}>
                    <div style={{ fontSize: "0.8rem", color: "#94a3b8", fontWeight: "700", textTransform: "uppercase" }}>Logged In As</div>
                    <div style={{ fontSize: "1rem", color: "#1e1b4b", fontWeight: "bold" }}>{studentInfo.name}</div>
                    <div style={{ fontSize: "0.75rem", color: "#64748b" }}>Roll No: {studentInfo.rollNumber}</div>
                </div>

                <button
                    onClick={() => setActiveTab('overview')}
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "12px",
                        padding: "12px 16px",
                        background: activeTab === 'overview' ? 'rgba(30, 27, 75, 0.06)' : 'transparent',
                        color: activeTab === 'overview' ? '#1e1b4b' : '#64748b',
                        border: "none",
                        borderRadius: "10px",
                        fontWeight: "600",
                        fontSize: "0.9rem",
                        cursor: "pointer",
                        width: "100%",
                        textAlign: "left"
                    }}
                >
                    📊 Overview Dashboard
                </button>

                <button
                    onClick={() => setActiveTab('grades')}
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "12px",
                        padding: "12px 16px",
                        background: activeTab === 'grades' ? 'rgba(30, 27, 75, 0.06)' : 'transparent',
                        color: activeTab === 'grades' ? '#1e1b4b' : '#64748b',
                        border: "none",
                        borderRadius: "10px",
                        fontWeight: "600",
                        fontSize: "0.9rem",
                        cursor: "pointer",
                        width: "100%",
                        textAlign: "left"
                    }}
                >
                    📘 Grades & Course Progress
                </button>

                <button
                    onClick={() => setActiveTab('admissions')}
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "12px",
                        padding: "12px 16px",
                        background: activeTab === 'admissions' ? 'rgba(30, 27, 75, 0.06)' : 'transparent',
                        color: activeTab === 'admissions' ? '#1e1b4b' : '#64748b',
                        border: "none",
                        borderRadius: "10px",
                        fontWeight: "600",
                        fontSize: "0.9rem",
                        cursor: "pointer",
                        width: "100%",
                        textAlign: "left"
                    }}
                >
                    ⏱️ Admission Status
                </button>
            </div>

            {/* Portal Content Workspace */}
            <div style={{ flex: 1, padding: "40px" }}>
                {renderContent()}
            </div>
        </div>
    );
}

export default Portal;
