
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function About() {

    const aboutRef = useRef(null);

    const cardData = [
        {
            icon: "fa-solid fa-code",
            title: "Web Development",
            description: "Creating modern, responsive, and visually engaging websites tailored to business needs. I focus on clean design, smooth user experiences, and performance to build websites that look great and work seamlessly across all devices."
        },
        {
            icon: "fa-solid fa-magnifying-glass",
            title: "SEO Optimization",
            description: "Improving website visibility and search engine performance through effective SEO strategies. From on-page optimization and technical analysis to content improvements, I focus on helping websites attract relevant organic traffic and reach the right audience."
        },
        {
            icon: "fa-solid fa-location-dot",
            title: "Google Business Profile Setup",
            description: "Helping local businesses build a strong presence on Google through profile setup and optimization. From business information and categories to services, photos, and profile improvements, I focus on making businesses easier to discover in local searches."
        },
        {
            icon: "fa-solid fa-palette",
            title: "Creative Poster Design",
            description: "Designing attractive and engaging promotional posters for businesses, brands, and marketing campaigns. Combining creative layouts, typography, colours, and AI-powered design tools to create visuals that communicate messages effectively and capture attention."
        }
    ];

    const workData = [
        {
            heading: "Discover",
            icon: "fa-solid fa-lightbulb",
            title: "Understanding the Vision",
            description: "I begin by understanding the project requirements, business goals, target audience, and expectations to get a clear picture of what needs to be achieved.",
            className: ""
        },
        {
            heading: "Plan",
            icon: "fa-solid fa-clipboard-list",
            title: "Building the Right Strategy",
            description: "I organize ideas, identify opportunities, and plan the right design, development, or digital marketing approach based on the project's goals.",
            className: "secondCard"
        },
        {
            heading: "Create",
            icon: "fa-solid fa-laptop-code",
            title: "Turning Ideas Into Reality",
            description: "This is where ideas take shape. I focus on creative design, website development, SEO implementation, and building solutions that deliver a smooth user experience.",
            className: ""
        },
        {
            heading: "Deliver",
            icon: "fa-solid fa-rocket",
            title: "Refine, Improve & Deliver",
            description: "I carefully review the work, make necessary improvements, and deliver the final result with attention to quality, usability, and performance.",
            className: "secondCard"
        }
    ];

    useEffect(() => {

        const ctx = gsap.context(() => {

            const mm = gsap.matchMedia();

            // DESKTOP ANIMATIONS
            mm.add("(min-width: 651px)", () => {

                // About cards - bottom to top
                gsap.utils.toArray(".aboutCard").forEach((card) => {

                    gsap.fromTo(card,
                        {
                            y: 65,
                            opacity: 0
                        },
                        {
                            y: 0,
                            opacity: 1,
                            duration: 0.85,
                            ease: "power3.out",
                            scrollTrigger: {
                                trigger: card,
                                start: "top 88%",
                                toggleActions: "play none none reverse"
                            }
                        }
                    );

                });

                // Right side elements - left to right
                gsap.utils.toArray(".right").forEach((element) => {

                    gsap.fromTo(element,
                        {
                            x: -75,
                            opacity: 0
                        },
                        {
                            x: 0,
                            opacity: 1,
                            duration: 0.9,
                            ease: "power3.out",
                            scrollTrigger: {
                                trigger: element,
                                start: "top 85%",
                                toggleActions: "play none none reverse"
                            }
                        }
                    );

                });

                // Left side elements - right to left
                gsap.utils.toArray(".left").forEach((element) => {

                    gsap.fromTo(element,
                        {
                            x: 75,
                            opacity: 0
                        },
                        {
                            x: 0,
                            opacity: 1,
                            duration: 0.9,
                            ease: "power3.out",
                            scrollTrigger: {
                                trigger: element,
                                start: "top 85%",
                                toggleActions: "play none none reverse"
                            }
                        }
                    );

                });

                // Button arrow
                gsap.fromTo(".arrowLeft",
                    {
                        x: -15,
                        opacity: 0
                    },
                    {
                        x: 0,
                        opacity: 1,
                        duration: 0.7,
                        ease: "power3.out",
                        scrollTrigger: {
                            trigger: ".who-btn",
                            start: "top 90%",
                            toggleActions: "play none none reverse"
                        }
                    }
                );

            });

            // MOBILE ANIMATIONS
            mm.add("(max-width: 650px)", () => {

                // Cards
                gsap.utils.toArray(".aboutCard").forEach((card) => {

                    gsap.fromTo(card,
                        {
                            y: 45,
                            opacity: 0
                        },
                        {
                            y: 0,
                            opacity: 1,
                            duration: 0.7,
                            ease: "power3.out",
                            scrollTrigger: {
                                trigger: card,
                                start: "top 92%",
                                toggleActions: "play none none reverse"
                            }
                        }
                    );

                });

                // Text elements
                gsap.utils.toArray(".right, .left").forEach((element) => {

                    gsap.fromTo(element,
                        {
                            y: 35,
                            opacity: 0
                        },
                        {
                            y: 0,
                            opacity: 1,
                            duration: 0.75,
                            ease: "power3.out",
                            scrollTrigger: {
                                trigger: element,
                                start: "top 90%",
                                toggleActions: "play none none reverse"
                            }
                        }
                    );

                });

                // Arrow
                gsap.fromTo(".arrowLeft",
                    {
                        y: 10,
                        opacity: 0
                    },
                    {
                        y: 0,
                        opacity: 1,
                        duration: 0.5,
                        ease: "power3.out",
                        scrollTrigger: {
                            trigger: ".who-btn",
                            start: "top 95%",
                            toggleActions: "play none none reverse"
                        }
                    }
                );

            });

        }, aboutRef);

        return () => {
            ctx.revert();
            ScrollTrigger.refresh();
        };

    }, []);

    return (

        <section id="About" ref={aboutRef}>

            <h2>About Me</h2>

            <div className="AboutContent">

                {/* WHO I AM */}

                <section id="who-I">

                    <div className="right">

                        <div className="about-title">
                            <span>01. </span>
                            Who I Am
                        </div>

                        <p>
                            Hey, I'm Naveen — a passionate web developer and digital creative interested in technology, design, and digital marketing. I enjoy building modern, user-friendly websites and exploring creative ways to improve online visibility through SEO and digital strategies. I believe in continuous learning, creative thinking, and turning ideas into meaningful digital experiences that help businesses grow and stand out online.
                        </p>

                        <div className="who-btn">
                            <a href="#works"><button id="who-wrkBtn">
                                <p>VIEW MY WORKS</p>
                                <i className="fa-solid fa-arrow-right arrowLeft"></i>
                            </button></a>
                        </div>

                    </div>

                    <div className="who-quote left">
                        <h3>
                            Think beyond limits. Create with purpose.
                        </h3>
                    </div>

                </section>


                {/* WHAT I DO */}

                <div className="What-I-Do">

                    <div className="about-title">
                        <span>02. </span>
                        What I Do
                    </div>

                    <div className="aboutCards">

                        {cardData.map((card, index) => (

                            <div className="aboutCard" key={index}>

                                <div className="card-icon">
                                    <i className={card.icon}></i>
                                </div>

                                <div className="about-cardContent">

                                    <h3>{card.title}</h3>

                                    <p>{card.description}</p>

                                </div>

                                <div className="corner-circle"></div>

                            </div>

                        ))}

                    </div>

                </div>


                {/* HOW I WORK */}

                <div className="How-I-Work">

                    <div className="about-title">
                        <span>03. </span>
                        How I Work
                    </div>

                    <div className="workCards">

                        {workData.map((work, index) => (

                            <div
                                className={`workCard ${work.className}`}
                                key={index}
                            >

                                <div className="workCard-1 right">

                                    <div className="workCard-content">

                                        <div className="work-title">

                                            <i className={work.icon}></i>

                                            <h4>{work.title}</h4>

                                        </div>

                                        <p>{work.description}</p>

                                    </div>

                                </div>

                                <div className="workCard-2 left">

                                    <h3>{work.heading}</h3>

                                </div>

                            </div>

                        ))}

                    </div>

                </div>

            </div>

        </section>

    );

}
