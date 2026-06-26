import { useState, useRef, useEffect } from 'react';

function Chatbot() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { sender: 'bot', text: "Hello! Welcome to Punjab College Support. How can I help you today?" }
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const chatEndRef = useRef(null);

    // Scroll to bottom on new message
    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isTyping]);

    const FAQ_RESPONSES = {
        admissions: "Admissions for the 2026 academic session are currently OPEN. You can apply online via the Admissions section or visit our main campus. Required: Matric/O-Level results.",
        scholarships: "Punjab College offers generous merit-based scholarships! If you have 90%+ marks, you get a 100% tuition fee waiver. Concessions are also available for kinship, teacher's children, and sports achievers.",
        courses: "We offer top BS programs: BS Computer Science, BS Software Engineering, BS Information Technology, and BBA. All programs are HEC recognized and industry-focused.",
        portal: "The Student Portal allows you to track your application status, check academic grades, and review lecture schedules. Click the 'Student Portal' button in the navbar to log in as a guest student!",
        contact: "You can reach us at info@punjabcollege.edu.pk or call our support helpline at +92 300 1234567. We are open Mon-Fri (8:30 AM - 4:00 PM)."
    };

    const handleOptionClick = (option, label) => {
        // User message
        const userMsg = { sender: 'user', text: label };
        setMessages(prev => [...prev, userMsg]);
        setIsTyping(true);

        setTimeout(() => {
            setIsTyping(false);
            const botMsg = {
                sender: 'bot',
                text: FAQ_RESPONSES[option] || "I'm sorry, I didn't quite catch that. Please try selecting one of the support options or contact us directly."
            };
            setMessages(prev => [...prev, botMsg]);
        }, 800);
    };

    const handleSend = (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        const userMsg = { sender: 'user', text: input };
        setMessages(prev => [...prev, userMsg]);
        const userInput = input.toLowerCase();
        setInput('');
        setIsTyping(true);

        setTimeout(() => {
            setIsTyping(false);
            let botText = "Thank you for your message! For direct inquiries, we recommend choosing from the quick links below or emailing us at info@punjabcollege.edu.pk.";

            if (userInput.includes('scholarship') || userInput.includes('discount') || userInput.includes('fee')) {
                botText = FAQ_RESPONSES.scholarships;
            } else if (userInput.includes('admission') || userInput.includes('apply') || userInput.includes('open')) {
                botText = FAQ_RESPONSES.admissions;
            } else if (userInput.includes('course') || userInput.includes('program') || userInput.includes('bs')) {
                botText = FAQ_RESPONSES.courses;
            } else if (userInput.includes('portal') || userInput.includes('login') || userInput.includes('dashboard')) {
                botText = FAQ_RESPONSES.portal;
            } else if (userInput.includes('contact') || userInput.includes('phone') || userInput.includes('email')) {
                botText = FAQ_RESPONSES.contact;
            }

            const botMsg = { sender: 'bot', text: botText };
            setMessages(prev => [...prev, botMsg]);
        }, 1000);
    };

    return (
        <div style={{ position: "fixed", bottom: "30px", right: "30px", zIndex: 10000, fontFamily: "'Outfit', sans-serif" }}>
            {/* Chat Floating Button */}
            {!isOpen && (
                <button
                    onClick={() => setIsOpen(true)}
                    style={{
                        width: "60px",
                        height: "60px",
                        borderRadius: "50%",
                        background: "linear-gradient(135deg, #e13a27 0%, #1e1b4b 100%)",
                        color: "white",
                        border: "none",
                        cursor: "pointer",
                        boxShadow: "0 8px 30px rgba(225, 58, 39, 0.4)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "28px",
                        transition: "all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
                        animation: "floatEffect 4s ease-in-out infinite"
                    }}
                    onMouseEnter={(e) => {
                        e.target.style.transform = "scale(1.1) rotate(10deg)";
                    }}
                    onMouseLeave={(e) => {
                        e.target.style.transform = "scale(1) rotate(0deg)";
                    }}
                >
                    💬
                </button>
            )}

            {/* Chat Window */}
            {isOpen && (
                <div style={{
                    width: "360px",
                    height: "480px",
                    background: "var(--card-bg, #ffffff)",
                    borderRadius: "20px",
                    boxShadow: "0 12px 40px rgba(0, 0, 0, 0.15)",
                    border: "1px solid var(--border, #e2e8f0)",
                    display: "flex",
                    flexDirection: "column",
                    overflow: "hidden",
                    animation: "fadeInUp 0.3s ease-out"
                }}>
                    {/* Header */}
                    <div style={{
                        background: "linear-gradient(135deg, #1e1b4b 0%, #2e2b6f 100%)",
                        color: "white",
                        padding: "16px 20px",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        borderBottom: "3px solid #ffb703"
                    }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                            <div style={{
                                width: "36px",
                                height: "36px",
                                borderRadius: "50%",
                                background: "#ffb703",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                fontWeight: "bold",
                                color: "#1e1b4b",
                                fontSize: "18px"
                            }}>
                                🎓
                            </div>
                            <div>
                                <h4 style={{ margin: 0, fontSize: "0.95rem", fontWeight: "700" }}>PGC Assistant</h4>
                                <span style={{ fontSize: "0.75rem", color: "#34d399", display: "flex", alignItems: "center", gap: "4px" }}>
                                    <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#34d399", display: "inline-block" }}></span>
                                    Online • Answers Instantly
                                </span>
                            </div>
                        </div>
                        <button
                            onClick={() => setIsOpen(false)}
                            style={{
                                background: "none",
                                border: "none",
                                color: "rgba(255, 255, 255, 0.8)",
                                fontSize: "20px",
                                cursor: "pointer",
                                padding: "4px"
                            }}
                        >
                            ✕
                        </button>
                    </div>

                    {/* Messages Body */}
                    <div style={{
                        flex: 1,
                        padding: "20px",
                        overflowY: "auto",
                        background: "var(--bg-alt, #f8fafc)",
                        display: "flex",
                        flexDirection: "column",
                        gap: "12px"
                    }}>
                        {messages.map((msg, index) => {
                            const isBot = msg.sender === 'bot';
                            return (
                                <div
                                    key={index}
                                    style={{
                                        alignSelf: isBot ? "flex-start" : "flex-end",
                                        maxWidth: "80%",
                                        padding: "12px 16px",
                                        borderRadius: isBot ? "16px 16px 16px 4px" : "16px 16px 4px 16px",
                                        background: isBot ? "white" : "#1e1b4b",
                                        color: isBot ? "#334155" : "white",
                                        fontSize: "0.88rem",
                                        lineHeight: "1.4",
                                        boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
                                        border: isBot ? "1px solid #e2e8f0" : "none",
                                        textAlign: "left"
                                    }}
                                >
                                    {msg.text}
                                </div>
                            );
                        })}

                        {isTyping && (
                            <div style={{
                                alignSelf: "flex-start",
                                padding: "12px 16px",
                                borderRadius: "16px 16px 16px 4px",
                                background: "white",
                                color: "#94a3b8",
                                fontSize: "0.85rem",
                                boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
                                border: "1px solid #e2e8f0",
                                display: "flex",
                                gap: "4px",
                                alignItems: "center"
                            }}>
                                <span>Typing</span>
                                <span style={{ animation: "floatEffect 1s infinite" }}>.</span>
                                <span style={{ animation: "floatEffect 1s infinite 0.2s" }}>.</span>
                                <span style={{ animation: "floatEffect 1s infinite 0.4s" }}>.</span>
                            </div>
                        )}
                        <div ref={chatEndRef} />
                    </div>

                    {/* Quick Options Chips */}
                    <div style={{
                        padding: "10px 15px",
                        background: "var(--card-bg, #ffffff)",
                        borderTop: "1px solid var(--border, #e2e8f0)",
                        display: "flex",
                        flexWrap: "wrap",
                        gap: "8px",
                        justifyContent: "center"
                    }}>
                        <button
                            onClick={() => handleOptionClick('admissions', 'Admission Open?')}
                            style={{
                                padding: "6px 12px",
                                fontSize: "0.75rem",
                                borderRadius: "20px",
                                border: "1px solid #ffb703",
                                background: "rgba(255, 183, 3, 0.08)",
                                color: "#1e1b4b",
                                cursor: "pointer",
                                fontWeight: "600"
                            }}
                        >
                            📅 Admissions 2026
                        </button>
                        <button
                            onClick={() => handleOptionClick('scholarships', 'Scholarship Policy?')}
                            style={{
                                padding: "6px 12px",
                                fontSize: "0.75rem",
                                borderRadius: "20px",
                                border: "1px solid #e13a27",
                                background: "rgba(225, 58, 39, 0.05)",
                                color: "#e13a27",
                                cursor: "pointer",
                                fontWeight: "600"
                            }}
                        >
                            💰 Scholarship Guide
                        </button>
                        <button
                            onClick={() => handleOptionClick('courses', 'What programs?')}
                            style={{
                                padding: "6px 12px",
                                fontSize: "0.75rem",
                                borderRadius: "20px",
                                border: "1px solid #2e2b6f",
                                background: "rgba(46, 43, 111, 0.05)",
                                color: "#2e2b6f",
                                cursor: "pointer",
                                fontWeight: "600"
                            }}
                        >
                            📚 Degree Programs
                        </button>
                        <button
                            onClick={() => handleOptionClick('portal', 'How to login?')}
                            style={{
                                padding: "6px 12px",
                                fontSize: "0.75rem",
                                borderRadius: "20px",
                                border: "1px solid #64748b",
                                background: "#f1f5f9",
                                color: "#334155",
                                cursor: "pointer",
                                fontWeight: "600"
                            }}
                        >
                            🔑 Student Portal Info
                        </button>
                    </div>

                    {/* Input Footer */}
                    <form onSubmit={handleSend} style={{
                        display: "flex",
                        padding: "12px 16px",
                        borderTop: "1px solid var(--border, #e2e8f0)",
                        background: "var(--card-bg, #ffffff)",
                        gap: "10px"
                    }}>
                        <input
                            type="text"
                            placeholder="Type a message..."
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            style={{
                                flex: 1,
                                border: "1px solid #e2e8f0",
                                padding: "8px 12px",
                                borderRadius: "10px",
                                outline: "none",
                                fontSize: "0.85rem",
                                fontFamily: "inherit"
                            }}
                        />
                        <button
                            type="submit"
                            style={{
                                padding: "8px 15px",
                                background: "#1e1b4b",
                                color: "white",
                                border: "none",
                                borderRadius: "10px",
                                cursor: "pointer",
                                fontWeight: "bold",
                                fontSize: "0.85rem"
                            }}
                        >
                            Send
                        </button>
                    </form>
                </div>
            )}

            {/* Injected animations */}
            <style>{`
                @keyframes fadeInUp {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>
        </div>
    );
}

export default Chatbot;
