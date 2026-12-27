
import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Home() {

    const homeRef = useRef(null);

    useEffect(() => {

        const ctx = gsap.context(() => {

            const tl = gsap.timeline({
                defaults: {
                    ease: "power3.out",
                }
            });

            // Profile image animation
            tl.fromTo(".scrollLeft",
                {
                    x: 70,
                    opacity: 0,
                    scale: 0.95,
                },
                {
                    x: 0,
                    opacity: 1,
                    scale: 1,
                    duration: 1.1,
                }
            );

            // Text animation
            tl.fromTo(".scrollUp",
                {
                    y: 35,
                    opacity: 0,
                },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    stagger: 0.15,
                },
                "-=0.7"
            );

        }, homeRef);

        return () => ctx.revert();

    }, []);

    return (

        <section id="home" ref={homeRef}>

            <div className="home-Content">

                <h1 className="scrollUp">
                    HI, I'M
                    <br />
                    <span>NAVEEN</span>
                </h1>

                <span className="quote scrollUp">
                    Transforming Ideas
                    <br />
                    Into Digital Experiences.
                </span>

                <p className="scrollUp">
                    I build modern, responsive websites and improve
                    online visibility through SEO. Helping businesses
                    grow with effective digital solutions.
                </p>

                <div className="home-Actions scrollUp">

                    <a href="#projects" className="work-btn">
                        <span>View my work</span>
                        <i className="fa-solid fa-arrow-down"></i>
                    </a>

                    <a href="#contact" className="get-btn">
                        Get in touch
                        <span className="material-symbols-outlined">
                            north_east
                        </span>
                    </a>

                </div>

            </div>

            <div className="profile scrollLeft">

                <img
                    src="/Images/Landing Img.webp"
                    alt="Naveen - Web Developer"
                    className="profileImage"
                />

            </div>

        </section>
    );
}
