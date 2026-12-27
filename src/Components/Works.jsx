import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";


gsap.registerPlugin(ScrollTrigger);


function Web(){
        useEffect(() =>{

            gsap.utils.toArray(".webCard").forEach((card) =>{
                gsap.fromTo(card, 
                    {
                        y:100,
                        opacity:0,
                    },{
                    y:0,
                    opacity:1,
                    duration:1,
                    ease:"power3.out",

                    scrollTrigger: {
                        trigger:card,
                        start:"top 90%",
                        toggleActions:"play none none reverse"
                    }
                })

            })

            gsap.fromTo(".heading",{
                y:100,
                opacity:0
            },
        {
            y:0,
            opacity:1,
            scrollTrigger: {
                trigger:".heading",
                start:"top 90%",
                toggleActions:"play none none reverse"
            }
        })
        },[])



        const WebData =[
            {
                name:"Sri Dhayalan Sailage",
                image:"/Images/Dhayalan Silage.webp",
                alt:"Dhayalan Silage",
                link:"https://sri-dhayalan-silage.vercel.app/",
                bubble:"Web Development"
            },
            {
                name:"Friends Corner",
                image:"/Images/Friends Corner.webp",
                alt:"Friends Corner",
                link:"https://friendscorner-in.netlify.app/",
                bubble:"Web Development"
            },
            {
                name:"Senthur Murugan Temple",
                image:"/Images/Senthur Murugan Temple.webp",
                alt:"Senthur Murugan Temple",
                link:"https://senthurmurugantemple.in/",
                bubble:"Web Development"
            },
            {
                name:"Qr Factory",
                image:"/Images/Qr Factory.webp",
                alt:"Qr Factory",
                link:"https://qr-facrory.vercel.app/",
                bubble:"Web Development"
            },
            {
                name:"Adventra Holidays",
                image:"/Images/Adventra Holidays.webp",
                alt:"Adventra Holidays",
                link:"file:///C:/Learnings/Web%20Pages/Adventra%20Holidays/index.html",
                bubble:"Web Development"
            },


        ]
    return(
        <section id="works">
        <div className="web-projectCards">
            {
                WebData.map((web) =>(
                    <div className="webCard">
                        <div className="webImage">
                            <img src={web.image} alt={web.alt} loading="lazy"
                                decoding="async"/>

                            <div className="web-arrow">
                                <a href={web.link}
                                    target="_blank">
                                    <span className="material-symbols-outlined">north_east</span>
                                </a>
                            </div>
                        </div>

                        <div className="webContent">
                            <h3>{web.name}</h3>
                            <p>{web.bubble}</p>
                        </div>


                    </div>
                ))
            }
            
        </div>
        </section>
    )
}


export default function Works(){

    return(
    <section id="myWorks">
        <h2 className="heading">My Works</h2>

        <Web />
    </section>
 )
}