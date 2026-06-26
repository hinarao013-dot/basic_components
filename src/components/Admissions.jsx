import { useState } from 'react';

function Admissions({ id }) {
    const [marksPercentage, setMarksPercentage] = useState(85);
    const [activeFaq, setActiveFaq] = useState(null);

    const timelineSteps = [
        { step: "01", title: "Apply Online", desc: "Submit the online registration form and upload academic details." },
        { step: "02", title: "Entry Evaluation", desc: "Sit for the PGC entry assessment test (applicable to specific programs)." },
        { step: "03", title: "Merit List", desc: "Check placement results in the first, second or third merit list." },
        { step: "04", title: "Verification", desc: "Submit original physical academic documents at the campus." },
        { step: "05", title: "Enrollment", desc: "Clear first semester dues to finalize university enrollment." }
    ];

    const faqs = [
        {
            q: "What is the scholarship policy at Punjab College?",
            a: "Punjab College is proud to offer up to 100% free education scholarships to high achievers. Students with 90%+ marks qualify for a full tuition fee waiver. We also provide sibling concessions, teacher's children discounts, and assistance for financially challenged students."
        },
        {
            q: "What is the application deadline for the 2026 session?",
            a: "The final date for submitting applications for the Fall 2026 cycle is October 15, 2026. However, seats in computing and engineering programs are highly competitive, so early application is strongly encouraged."
        },
        {
            q: "Are the degree programs HEC recognized?",
            a: "Yes, all degree programs offered at Punjab College are fully recognized by the Higher Education Commission (HEC) of Pakistan and respective regulatory councils (like NCEAC for computing and PEC for engineering)."
        },
        {
            q: "Do you offer transportation facilities?",
            a: "Yes! Punjab College possesses a massive fleet of comfortable buses covering all major routes within the metropolitan areas. Students can register for a bus pass at the administration office during enrollment."
        }
    ];

    // Scholarship calculation logic matching PGC norms
    const calculateScholarship = (percentage) => {
        if (percentage >= 95) return { category: "Board Toppers & Mega Merit", waiver: 100, desc: "100% tuition waiver + Free books and stipend" };
        if (percentage >= 90) return { category: "Standard Merit Scholarship", waiver: 100, desc: "100% tuition fee waiver" };
        if (percentage >= 85) return { category: "High Achiever Scholarship", waiver: 75, desc: "75% tuition fee waiver" };
        if (percentage >= 80) return { category: "Academic Merit Concession", waiver: 50, desc: "50% tuition fee waiver" };
        if (percentage >= 70) return { category: "Encouragement Scholarship", waiver: 25, desc: "25% tuition fee waiver" };
        return { category: "Standard Fee Category", waiver: 0, desc: "Regular semester fees apply (Contact administration for financial aid options)" };
    };

    const scholarshipResult = calculateScholarship(marksPercentage);

    const toggleFaq = (idx) => {
        setActiveFaq(activeFaq === idx ? null : idx);
    };

    return (
        <section
            id={id}
            style={{
                padding: "100px 20px",
                background: "var(--bg-alt, #f8fafc)",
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
                        ⚡ Admissions Open 2026
                    </span>
                    <h2 style={{
                        fontSize: "3rem",
                        fontWeight: "800",
                        color: "var(--text-h)",
                        margin: "0 0 20px 0",
                        letterSpacing: "-1px"
                    }}>
                        Begin Your Journey
                    </h2>
                    <p style={{
                        maxWidth: "750px",
                        margin: "0 auto",
                        fontSize: "1.1rem",
                        lineHeight: "1.75",
                        color: "var(--text)"
                    }}>
                        Find everything you need to apply to Punjab College. Complete your online form, evaluate your merit tier, and calculate your eligibility for scholarships.
                    </p>
                </div>

                {/* Grid Layout: Timeline on Left, Calculator on Right */}
                <div style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
                    gap: "50px",
                    alignItems: "flex-start",
                    marginBottom: "80px",
                    textAlign: "left"
                }}>
                    {/* Left Column: Application Pipeline Timeline */}
                    <div>
                        <h3 style={{ fontSize: "1.8rem", color: "var(--text-h)", fontWeight: "800", marginBottom: "25px" }}>
                            How to Apply (5-Step Process)
                        </h3>
                        <div style={{ display: "flex", flexDirection: "column", gap: "25px", position: "relative" }}>
                            {timelineSteps.map((step, idx) => (
                                <div key={idx} style={{ display: "flex", gap: "20px", alignItems: "flex-start" }}>
                                    <div style={{
                                        fontSize: "1rem",
                                        fontWeight: "800",
                                        background: "var(--primary, #1e1b4b)",
                                        color: "white",
                                        width: "36px",
                                        height: "36px",
                                        borderRadius: "50%",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        flexShrink: 0,
                                        boxShadow: "var(--shadow-sm)"
                                    }}>
                                        {step.step}
                                    </div>
                                    <div>
                                        <h4 style={{ margin: "0 0 5px 0", color: "var(--text-h)", fontSize: "1.1rem", fontWeight: "700" }}>
                                            {step.title}
                                        </h4>
                                        <p style={{ margin: 0, color: "var(--text)", fontSize: "0.9rem", lineHeight: "1.5" }}>
                                            {step.desc}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right Column: Scholarship Calculator */}
                    <div style={{
                        background: "white",
                        padding: "40px",
                        borderRadius: "24px",
                        boxShadow: "var(--shadow)",
                        border: "1px solid var(--border)",
                        position: "sticky",
                        top: "100px"
                    }}>
                        <h3 style={{ fontSize: "1.6rem", color: "var(--text-h)", fontWeight: "800", marginBottom: "15px", display: "flex", alignItems: "center", gap: "8px" }}>
                            <span>💰 Scholarship Estimator</span>
                        </h3>
                        <p style={{ color: "var(--text)", fontSize: "0.9rem", lineHeight: "1.6", marginBottom: "30px" }}>
                            Input your previous board exam (Matric / O-Level / Intermediate) percentage to instantly check your tuition fee discount category.
                        </p>

                        {/* Slider Controller */}
                        <div style={{ marginBottom: "35px" }}>
                            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px", fontWeight: "700" }}>
                                <span style={{ color: "var(--text)" }}>Previous Marks Percentage</span>
                                <span style={{ color: "var(--accent)", fontSize: "1.2rem" }}>{marksPercentage}%</span>
                            </div>
                            <input
                                type="range"
                                min="50"
                                max="100"
                                value={marksPercentage}
                                onChange={(e) => setMarksPercentage(parseInt(e.target.value))}
                                style={{
                                    width: "100%",
                                    height: "8px",
                                    borderRadius: "5px",
                                    background: "#e2e8f0",
                                    outline: "none",
                                    cursor: "pointer",
                                    accentColor: "var(--accent)"
                                }}
                            />
                            <div style={{ display: "flex", justifyContent: "space-between", marginTop: "5px", fontSize: "0.8rem", color: "#94a3b8" }}>
                                <span>50% Minimum</span>
                                <span>100% Board Top</span>
                            </div>
                        </div>

                        {/* Calculation Results Card */}
                        <div style={{
                            background: "var(--bg-alt)",
                            padding: "25px",
                            borderRadius: "16px",
                            border: "1px dashed var(--border)",
                            textAlign: "center"
                        }}>
                            <span style={{ fontSize: "0.8rem", textTransform: "uppercase", fontWeight: "bold", letterSpacing: "0.5px", color: "var(--text)" }}>
                                {scholarshipResult.category}
                            </span>
                            <h2 style={{ fontSize: "3.2rem", margin: "10px 0", color: "var(--accent)", fontWeight: "800" }}>
                                {scholarshipResult.waiver}% <span style={{ fontSize: "1.5rem", fontWeight: "600", color: "var(--text-h)" }}>Waiver</span>
                            </h2>
                            <p style={{ margin: 0, fontSize: "0.9rem", fontWeight: "600", color: "var(--text-h)", lineHeight: "1.5" }}>
                                {scholarshipResult.desc}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Admission FAQ Accordions */}
                <div style={{ maxWidth: "800px", margin: "0 auto", textAlign: "left" }}>
                    <h3 style={{ fontSize: "1.8rem", color: "var(--text-h)", fontWeight: "800", marginBottom: "30px", textAlign: "center" }}>
                        Frequently Asked Questions
                    </h3>
                    <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
                        {faqs.map((faq, idx) => {
                            const isOpen = activeFaq === idx;
                            return (
                                <div
                                    key={idx}
                                    style={{
                                        background: "white",
                                        borderRadius: "16px",
                                        border: "1px solid var(--border)",
                                        overflow: "hidden",
                                        boxShadow: "var(--shadow-sm)",
                                        transition: "all 0.3s ease"
                                    }}
                                >
                                    <button
                                        onClick={() => toggleFaq(idx)}
                                        style={{
                                            width: "100%",
                                            padding: "20px 25px",
                                            background: "none",
                                            border: "none",
                                            textAlign: "left",
                                            display: "flex",
                                            justifyContent: "space-between",
                                            alignItems: "center",
                                            cursor: "pointer",
                                            color: "var(--text-h)",
                                            fontWeight: "700",
                                            fontSize: "1.05rem"
                                        }}
                                    >
                                        <span>{faq.q}</span>
                                        <span style={{
                                            fontSize: "1.2rem",
                                            color: "var(--accent)",
                                            transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
                                            transition: "transform 0.2s"
                                        }}>
                                            ➕
                                        </span>
                                    </button>

                                    {isOpen && (
                                        <div style={{
                                            padding: "0 25px 20px 25px",
                                            fontSize: "0.95rem",
                                            lineHeight: "1.6",
                                            color: "var(--text)",
                                            animation: "slideDown 0.3s ease-out"
                                        }}>
                                            {faq.a}
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* CSS Animation definitions */}
            <style>{`
                @keyframes slideDown {
                    from { opacity: 0; max-height: 0; }
                    to { opacity: 1; max-height: 500px; }
                }
            `}</style>
        </section>
    );
}

export default Admissions;