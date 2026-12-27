import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function NavBar() {

    const navRef = useRef(null);
    const menuRef = useRef(null);

    const [menuOpen, setMenuOpen] = useState(false);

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

                // Desktop-la menu always visible
                gsap.set(menuRef.current, {
                    clearProps: "height,opacity"
                });

            }
        };

        animateMenu();

        // Screen resize handling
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
            >

                <a href="#home" onClick={closeMenu}>
                    Home
                </a>

                <a href="#About" onClick={closeMenu}>
                    About Me
                </a>

                <a href="#myWorks" onClick={closeMenu}>
                    Works
                </a>

                <a href="#techStack" onClick={closeMenu}>
                    Tech Stack
                </a>

                {/* Mobile Contact Link */}
                <a
                    href="#contact"
                    className="mobile-contact"
                    onClick={closeMenu}
                >
                    Contact Me
                </a>

            </div>


            {/* DESKTOP CONTACT BUTTON */}
            <div className="nav-Action">

                <a href="#contact" className="nav-btn">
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