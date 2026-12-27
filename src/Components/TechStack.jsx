

export default function TechStack(){

    const ToolsData = [
        {
            icon:"devicon-html5-plain colored",
        },
        {
            icon:"devicon-css3-plain colored",
        },
        {
            icon:"devicon-javascript-plain colored",
        },
        {
            icon:"devicon-react-original colored",
        },
        {
            icon:"devicon-vscode-plain colored",
        },
        {
            icon:"devicon-git-plain colored",
        },

        {
            icon:"devicon-python-plain colored",
        },
                {
            icon:"devicon-html5-plain colored",
        },
        {
            icon:"devicon-css3-plain colored",
        },
        {
            icon:"devicon-javascript-plain colored",
        },
        {
            icon:"devicon-react-original colored",
        },
        {
            icon:"devicon-vscode-plain colored",
        },
        {
            icon:"devicon-git-plain colored",
        },

        {
            icon:"devicon-python-plain colored",
        },
    ]


    const ToolsData2 = [
        {
            icon:"https://cdn.simpleicons.org/shopify",
            alt:"Shopify"
        },
        {
            icon:"https://cdn.simpleicons.org/semrush",
            alt:"SEMrush"
        },
        {
            icon:"https://cdn.simpleicons.org/googlesearchconsole",
            alt:"Google Search Console"
        },
        {
            icon:"https://cdn.simpleicons.org/netlify",
            alt:"Netlify"
        },
        {
            icon:"https://cdn.simpleicons.org/shopify",
            alt:"Shopify"
        },
        {
            icon:"https://cdn.simpleicons.org/semrush",
            alt:"SEMrush"
        },
        {
            icon:"https://cdn.simpleicons.org/googlesearchconsole",
            alt:"Google Search Console"
        },
        {
            icon:"https://cdn.simpleicons.org/netlify",
            alt:"Netlify"
        },
        {
            icon:"https://cdn.simpleicons.org/shopify",
            alt:"Shopify"
        },
        {
            icon:"https://cdn.simpleicons.org/semrush",
            alt:"SEMrush"
        },
        {
            icon:"https://cdn.simpleicons.org/googlesearchconsole",
            alt:"Google Search Console"
        },
        {
            icon:"https://cdn.simpleicons.org/netlify",
            alt:"Netlify"
        },
    ]


     const ToolsData4 = [
        {
            icon:"Images/Google Trends.webp",
            alt:"Google Trends"
        },
        {
            icon:"/Images/Console.webp",
            alt:"Google Console"
        },
        {
            icon:"Images/Keyword Everywhere.webp",
            alt:"Keyword Everywhere"
        },
        {
            icon:"Images/Canva.webp",
            alt:"Canva"
        },

        {
            icon:"Images/google-ads.webp",
            alt:"Keyword Everywhere"
        },
        {
            icon:"Images/SEO Quake.webp",
            alt:"SEO Quake"
        },


        {
            icon:"Images/Google Trends.webp",
            alt:"Google Trends"
        },
        {
            icon:"/Images/Console.webp",
            alt:"Google Console"
        },
        {
            icon:"Images/Keyword Everywhere.webp",
            alt:"Keyword Everywhere"
        },
        {
            icon:"Images/Canva.webp",
            alt:"Canva"
        },

        {
            icon:"Images/google-ads.webp",
            alt:"Keyword Everywhere"
        },
        {
            icon:"Images/SEO Quake.webp",
            alt:"Canva"
        },
        


    ]

     const ToolsData3 = [
        {
            icon:"Images/Node Js.webp",
            alt:"Node Js"
        },
        {
            icon:"/Images/Postman.webp",
            alt:"Postman"
        },
        {
            icon:"Images/Mangodb.webp",
            alt:"Mangodb"
        },
        {
            icon:"Images/Gsap.webp",
            alt:"Gsap"
        },
        {
            icon:"Images/AIOSEO.webp",
            alt:"AIOSEO"
        },
        {
            icon:"Images/Git.webp",
            alt:"Git"
        },


        {
            icon:"Images/Node Js.webp",
            alt:"Node Js"
        },
        {
            icon:"/Images/Postman.webp",
            alt:"Postman"
        },
        {
            icon:"Images/Mangodb.webp",
            alt:"Mangodb"
        },
        {
            icon:"Images/Gsap.webp",
            alt:"Gsap"
        },
        {
            icon:"Images/AIOSEO.webp",
            alt:"AIOSEO"
        },
        {
            icon:"Images/Git.webp",
            alt:"Git"
        },



    ]



    return(
        <section id="techStack">
            <div className="techstack-content">
                <h2>MY TECH STACK</h2>
                
                
                <p>
                    From modern web development tools to SEO and creative design platforms, I use a combination of technologies and tools to build engaging websites, improve online visibility, and create meaningful digital experiences.
                </p>
                
            </div>
            <div className="tech-stackIcons">

            
                <div className="TechCards">
                    <div className="TechCard">
                        {
                            ToolsData.map((tool)=>(
                                <i className={tool.icon}></i>
                            ))
                        }
                    </div>

                    <div className="TechCard second-column">
                        {
                            ToolsData2.map((tool)=>(
                                <img  src={tool.icon} alt={tool.alt} />
                            ))
                        }

                    </div>

                    <div className="TechCard">
                        {
                            ToolsData3.map((tool)=>(
                                <img  src={tool.icon} alt={tool.alt}
                                loading="lazy"
                                decoding="async"/>
                            ))
                        }

                    </div>

                    <div className="TechCard second-column">
                        {
                            ToolsData4.map((tool)=>(
                                <img  src={tool.icon} alt={tool.alt}
                                loading="lazy"
                                decoding="async"/>
                            ))
                        }

                    </div>
                    

                </div>
            </div>
        </section>
    )
}