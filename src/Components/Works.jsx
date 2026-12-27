
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);


function Web() {

    const webRef = useRef(null);

    useEffect(() => {

        const ctx = gsap.context(() => {

            // PROJECT CARDS REVEAL
            const cards = gsap.utils.toArray(".webCard");

            cards.forEach((card) => {

                gsap.fromTo(
                    card,
                    {
                        y: 80,
                        opacity: 0,
                        scale: 0.96
                    },
                    {
                        y: 0,
                        opacity: 1,
                        scale: 1,
                        duration: 1,
                        ease: "power3.out",

                        scrollTrigger: {
                            trigger: card,
                            start: "top 88%",
                            toggleActions: "play none none reverse"
                        }
                    }
                );

            });


        }, webRef);

        return () => ctx.revert();

    }, []);


    const WebData = [
        {
            name: "Sri Dhayalan Sailage",
            image: "/Images/Dhayalan Silage.webp",
            alt: "Dhayalan Silage",
            link: "https://sri-dhayalan-silage.vercel.app/",
            bubble: "Web Development"
        },
        {
            name: "Friends Corner",
            image: "/Images/Friends Corner.webp",
            alt: "Friends Corner",
            link: "https://friendscorner-in.netlify.app/",
            bubble: "Web Development"
        },
        {
            name: "Senthur Murugan Temple",
            image: "/Images/Senthur Murugan Temple.webp",
            alt: "Senthur Murugan Temple",
            link: "https://senthurmurugantemple.in/",
            bubble: "Web Development"
        },
        {
            name: "Qr Factory",
            image: "/Images/Qr Factory.webp",
            alt: "Qr Factory",
            link: "https://qr-facrory.vercel.app/",
            bubble: "Web Development"
        },
        {
            name: "Adventra Holidays",
            image: "/Images/Adventra Holidays.webp",
            alt: "Adventra Holidays",
            link: "https://adventra-holidays.netlify.app/",
            bubble: "Web Development"
        }
    ];


    return (

        <section id="works" ref={webRef}>

            <div className="web-projectCards">

                {WebData.map((web, index) => (

                    <div className="webCard" key={web.name}>

                        <div className="webImage">

                            <img
                                src={web.image}
                                alt={web.alt}
                                loading="lazy"
                                decoding="async"
                            />

                            <div className="web-arrow">

                                <a
                                    href={web.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`View ${web.name}`}
                                >
                                    <span className="material-symbols-outlined">
                                        north_east
                                    </span>
                                </a>

                            </div>

                        </div>


                        <div className="webContent">

                            <h3>{web.name}</h3>

                            <p>{web.bubble}</p>

                        </div>

                    </div>

                ))}

            </div>

        </section>

    );

}


export default function Works() {

    const headingRef = useRef(null);

    useEffect(() => {

        const ctx = gsap.context(() => {

            gsap.fromTo(
                headingRef.current,
                {
                    y: 60,
                    opacity: 0
                },
                {
                    y: 0,
                    opacity: 1,
                    duration: 1,
                    ease: "power3.out",

                    scrollTrigger: {
                        trigger: headingRef.current,
                        start: "top 90%",
                        toggleActions: "play none none reverse"
                    }
                }
            );

        });

        return () => ctx.revert();

    }, []);


    return (

        <section id="myWorks">

            <h2 className="heading" ref={headingRef}>
                My Works
            </h2>

            <Web />

        </section>

    );

}
