
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function NavBar() {

    const navRef = useRef(null);
    const menuRef = useRef(null);

    const [menuOpen, setMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState("home");

    // NAVBAR ENTRANCE ANIMATION
    useEffect(() => {

        const ctx = gsap.context(() => {

            gsap.fromTo(
                navRef.current,
                {
                    y: -60,
                    opacity: 0
                },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    ease: "power3.out"
                }
            );

        }, navRef);

        return () => ctx.revert();

    }, []);


    // SCROLL SPY - ACTIVE SECTION DETECTION
    useEffect(() => {

        const sectionIds = [
            "home",
            "About",
            "myWorks",
            "techStack",
            "contact"
        ];

        const sections = sectionIds
            .map(id => document.getElementById(id))
            .filter(Boolean);

        const observer = new IntersectionObserver(

            (entries) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {
                        setActiveSection(entry.target.id);
                    }

                });

            },

            {
                root: null,
                rootMargin: "-30% 0px -60% 0px",
                threshold: 0
            }

        );

        sections.forEach(section => observer.observe(section));

        return () => observer.disconnect();

    }, []);


    // MOBILE MENU ANIMATION
    useEffect(() => {

        const mediaQuery = window.matchMedia("(max-width: 650px)");

        const animateMenu = () => {

            if (!menuRef.current) return;

            if (mediaQuery.matches) {

                gsap.to(menuRef.current, {
                    height: menuOpen ? "auto" : 0,
                    opacity: menuOpen ? 1 : 0,
                    duration: 0.4,
                    ease: "power2.out"
                });

            } else {

                gsap.set(menuRef.current, {
                    clearProps: "height,opacity"
                });

            }
        };

        animateMenu();

        mediaQuery.addEventListener("change", animateMenu);

        return () => {
            mediaQuery.removeEventListener("change", animateMenu);
        };

    }, [menuOpen]);


    // CLOSE MENU
    const closeMenu = () => {
        setMenuOpen(false);
    };


    // TOGGLE MENU
    const toggleMenu = () => {
        setMenuOpen(prev => !prev);
    };


    return (

        <nav ref={navRef} className="navbar">

            {/* LOGO */}
            <a href="#home" className="name" onClick={closeMenu}>
                <span>N</span>
            </a>


            {/* NAVIGATION LINKS */}
            <div
                className="nav-Links"
                ref={menuRef}
                id="mobile-navigation"
            >

                <a
                    href="#home"
                    onClick={closeMenu}
                    className={activeSection === "home" ? "active" : ""}
                    aria-current={activeSection === "home" ? "page" : undefined}
                >
                    Home
                </a>

                <a
                    href="#About"
                    onClick={closeMenu}
                    className={activeSection === "About" ? "active" : ""}
                    aria-current={activeSection === "About" ? "page" : undefined}
                >
                    About Me
                </a>

                <a
                    href="#myWorks"
                    onClick={closeMenu}
                    className={activeSection === "myWorks" ? "active" : ""}
                    aria-current={activeSection === "myWorks" ? "page" : undefined}
                >
                    Works
                </a>

                <a
                    href="#techStack"
                    onClick={closeMenu}
                    className={activeSection === "techStack" ? "active" : ""}
                    aria-current={activeSection === "techStack" ? "page" : undefined}
                >
                    Tech Stack
                </a>

                {/* MOBILE CONTACT LINK */}
                <a
                    href="#contact"
                    className={`mobile-contact ${activeSection === "contact" ? "active" : ""}`}
                    onClick={closeMenu}
                >
                    Contact Me
                </a>

            </div>


            {/* DESKTOP CONTACT BUTTON */}
            <div className="nav-Action">

                <a
                    href="#contact"
                    className={`nav-btn ${activeSection === "contact" ? "active" : ""}`}
                >
                    Contact Me
                </a>

            </div>


            {/* HAMBURGER BUTTON */}
            <button
                className={`menu-toggle ${menuOpen ? "active" : ""}`}
                onClick={toggleMenu}
                aria-label="Toggle navigation"
                aria-expanded={menuOpen}
                aria-controls="mobile-navigation"
            >

                <span></span>
                <span></span>
                <span></span>

            </button>

        </nav>

    );

}
