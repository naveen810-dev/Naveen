import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";


gsap.registerPlugin(ScrollTrigger);


export default function Home(){

    useEffect(()=>{



        gsap.fromTo(".scrollLeft",{
            x:100,
        },
        {
            x:0,
            duration:0.5,
            ease:"power3"

        })

        gsap.fromTo(".scrollUp",{
            y:100,
        },
        {
            y:0,
            duration:0.5,
            stagger:0.1

        })

        
    })

    return(
        <section id="home">
            <div className="home-Content scrollRight">
                <h1 className="scrollUp">HI, I'M
                    <br /> 
                    <span>NAVEEN</span>
                </h1>

                <span className="quote scrollUp">
                    Transforming Ideas <br />Into Digital Experiences.</span>

                <p  className="scrollUp">I build modern, responsive websites and improve online visibility through SEO. Helping businesses grow with effective digital solutions.</p>

                <div className="home-Actions scrollUp">
                    <a href="" className="work-btn">
                        <span>
                            View my work
                        </span>
                        
                        <i className="fa-solid fa-arrow-down"></i>
                        
                    </a>
                    <a href="" className="get-btn">
                        Get in touch 
                        
                        <span className="material-symbols-outlined">
                        north_east
                        </span>
                    </a>
                </div>
            </div>
            <div className="profile scrollLeft">
                <img src="/Images/Landing Img.webp" alt=""  className="profileImage"/>
            </div>
            
        </section>
    )
}