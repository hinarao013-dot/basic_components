import { useState, useEffect } from 'react';

function Navbar({ currentPage, onNavigate, onEnterPortal, isInPortal }) {
    const [hoveredItem, setHoveredItem] = useState(null);
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    // List of menu items mapping to section IDs or subviews
    const menuItems = [
        { name: 'Home', label: 'Home' },
        { name: 'About', label: 'About' },
        { name: 'Departments', label: 'Departments' },
        { name: 'Courses', label: 'Programs' },
        { name: 'Admissions', label: 'Admissions' },
        { name: 'Contact', label: 'Contact' }
    ];

    // Scroll listener for sticky glass effect
    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 20) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleItemClick = (name) => {
        onNavigate(name);
        setMobileOpen(false);
    };

    return (
        <nav style={{
            background: scrolled ? "rgba(30, 27, 75, 0.95)" : "#1e1b4b",
            backdropFilter: scrolled ? "blur(12px)" : "none",
            WebkitBackdropFilter: scrolled ? "blur(12px)" : "none",
            color: "white",
            padding: scrolled ? "12px 40px" : "20px 40px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            boxShadow: scrolled ? "0 10px 30px rgba(0,0,0,0.2)" : "0 4px 20px rgba(0,0,0,0.1)",
            fontFamily: "'Outfit', sans-serif",
            transition: "all 0.3s ease",
            borderBottom: "2px solid rgba(255, 183, 3, 0.3)"
        }}>
            {/* Logo */}
            <h2
                style={{
                    margin: 0,
                    cursor: "pointer",
                    fontSize: scrolled ? "1.4rem" : "1.6rem",
                    fontWeight: "800",
                    letterSpacing: "-0.5px",
                    textTransform: "uppercase",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    transition: "font-size 0.3s ease"
                }}
                onClick={() => {
                    if (isInPortal) {
                        onEnterPortal(false);
                    }
                    handleItemClick('Home');
                }}
            >
                {/* SVG Shield Emblem */}
                <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#ffb703" strokeWidth="2.5">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" fill="rgba(255, 183, 3, 0.1)" />
                    <polyline points="9 11 11 13 15 9" strokeWidth="3" />
                </svg>
                <span>
                    <span style={{ color: "#ffffff" }}>Punjab</span>{" "}
                    <span style={{ color: "#e13a27" }}>College</span>
                </span>
            </h2>

            {/* Desktop Navigation Links */}
            {!isInPortal && (
                <ul style={{
                    display: "flex",
                    listStyle: "none",
                    gap: "24px",
                    margin: 0,
                    padding: 0,
                    alignItems: "center",
                }} className="desktop-menu">
                    {menuItems.map((item) => {
                        const isActive = currentPage === item.name;
                        const isHovered = hoveredItem === item.name;
                        return (
                            <li
                                key={item.name}
                                onClick={() => handleItemClick(item.name)}
                                onMouseEnter={() => setHoveredItem(item.name)}
                                onMouseLeave={() => setHoveredItem(null)}
                                style={{
                                    cursor: "pointer",
                                    fontSize: "0.95rem",
                                    fontWeight: "600",
                                    textTransform: "uppercase",
                                    letterSpacing: "0.5px",
                                    position: "relative",
                                    padding: "6px 0",
                                    color: isActive ? "#ffb703" : (isHovered ? "#ffffff" : "rgba(255, 255, 255, 0.8)"),
                                    transition: "color 0.3s ease"
                                }}
                            >
                                {item.label}
                                {/* Slide-under border animation */}
                                <span style={{
                                    position: "absolute",
                                    bottom: 0,
                                    left: 0,
                                    width: isActive ? "100%" : (isHovered ? "100%" : "0%"),
                                    height: "3px",
                                    backgroundColor: isActive ? "#ffb703" : "#e13a27",
                                    transition: "width 0.3s ease"
                                }} />
                            </li>
                        );
                    })}
                </ul>
            )}

            {/* Action buttons */}
            <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
                <button
                    onClick={() => onEnterPortal(!isInPortal)}
                    style={{
                        padding: scrolled ? "8px 18px" : "10px 22px",
                        background: isInPortal ? "transparent" : "linear-gradient(135deg, #e13a27 0%, #b82216 100%)",
                        color: "white",
                        border: isInPortal ? "1px solid white" : "none",
                        borderRadius: "20px",
                        fontWeight: "700",
                        fontSize: "0.85rem",
                        cursor: "pointer",
                        textTransform: "uppercase",
                        letterSpacing: "0.5px",
                        boxShadow: isInPortal ? "none" : "0 4px 15px rgba(225, 58, 39, 0.3)",
                        transition: "all 0.3s ease",
                        display: "flex",
                        alignItems: "center",
                        gap: "6px"
                    }}
                    onMouseEnter={(e) => {
                        e.target.style.transform = "translateY(-2px)";
                        if (!isInPortal) {
                            e.target.style.boxShadow = "0 6px 20px rgba(225, 58, 39, 0.5)";
                        } else {
                            e.target.style.background = "white";
                            e.target.style.color = "#1e1b4b";
                        }
                    }}
                    onMouseLeave={(e) => {
                        e.target.style.transform = "translateY(0)";
                        if (!isInPortal) {
                            e.target.style.boxShadow = "0 4px 15px rgba(225, 58, 39, 0.3)";
                        } else {
                            e.target.style.background = "transparent";
                            e.target.style.color = "white";
                        }
                    }}
                >
                    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5">
                        {isInPortal ? (
                            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" />
                        ) : (
                            <path d="M15 7a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h6M15 7V4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v3m-3 5h8" />
                        )}
                    </svg>
                    <span>{isInPortal ? "Website" : "Student Portal"}</span>
                </button>

                {/* Mobile Menu Hamburger (Visible on mobile only, hidden via CSS styled block or display toggle) */}
                {!isInPortal && (
                    <button
                        onClick={() => setMobileOpen(!mobileOpen)}
                        style={{
                            background: "transparent",
                            border: "none",
                            color: "white",
                            cursor: "pointer",
                            padding: "4px",
                            display: "none" // Managed dynamically by window size or CSS
                        }}
                        className="mobile-hamburger-btn"
                    >
                        <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2.5" fill="none">
                            {mobileOpen ? (
                                <line x1="18" y1="6" x2="6" y2="18" />
                            ) : (
                                <>
                                    <line x1="3" y1="12" x2="21" y2="12" />
                                    <line x1="3" y1="6" x2="21" y2="6" />
                                    <line x1="3" y1="18" x2="21" y2="18" />
                                </>
                            )}
                        </svg>
                    </button>
                )}
            </div>

            {/* Mobile Drawer (Injecting style for responsiveness) */}
            <style>{`
                @media (max-width: 860px) {
                    .desktop-menu {
                        display: none !important;
                    }
                    .mobile-hamburger-btn {
                        display: block !important;
                    }
                }
            `}</style>

            {/* Mobile Menu Panel */}
            {mobileOpen && !isInPortal && (
                <div style={{
                    position: "absolute",
                    top: "100%",
                    left: 0,
                    right: 0,
                    background: "#1e1b4b",
                    borderBottom: "3px solid #ffb703",
                    boxShadow: "0 15px 30px rgba(0,0,0,0.3)",
                    padding: "20px 40px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "15px",
                    zIndex: 9999,
                    animation: "fadeInDown 0.3s ease-out"
                }}>
                    {menuItems.map((item) => {
                        const isActive = currentPage === item.name;
                        return (
                            <div
                                key={item.name}
                                onClick={() => handleItemClick(item.name)}
                                style={{
                                    padding: "10px 0",
                                    fontSize: "1.1rem",
                                    fontWeight: "600",
                                    color: isActive ? "#ffb703" : "rgba(255,255,255,0.8)",
                                    borderBottom: "1px solid rgba(255,255,255,0.05)",
                                    cursor: "pointer"
                                }}
                            >
                                {item.label}
                            </div>
                        );
                    })}
                </div>
            )}
        </nav>
    );
}

export default Navbar;