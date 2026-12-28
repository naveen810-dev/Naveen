import { useState } from "react"
import emailjs from "@emailjs/browser";

export default function Contact(){

    const LinkData = [
        {
            icon:"fa-brands fa-instagram",
            link:"https://www.instagram.com/itz_naveen_810/",
        },
        {
            icon:"fa-brands fa-linkedin",
            link:"https://www.linkedin.com/in/naveen810",
        },
        {
            icon:"fa-brands fa-github",
            link:"https://github.com/naveen810-dev",
        },
    ]

    const ContactDetials = [
        {
            icon:"fa-solid fa-phone",
            link:"tel:+916380933584",
            name:"PHONE / WHATSAPP",
            data:"6380933584"
        },
        {
            icon:"fa-solid fa-envelope",
            link:"mailto:naveen.freelance8@gmail.com",
            name:"EMAIL ADDRESS",
            data:"naveen.freelance8@gmail.com"
        },
        {
            icon:"fa-solid fa-location-dot",
            link:"",
            name:"LOCATION",
            data:"Erode, Tamilnadu"

        },
    ]


    const [name,setName] = useState("");
    const [phoneNo,setPhoneNo] = useState("");
    const [mail,setMail] = useState("");
    const [message, setMessage] = useState("");
    const [status,setStatus] = useState("");

    console.log(name,phoneNo,mail,message)


    const handleSubmit = async (e) => {
            e.preventDefault();

        const phonePattern = /^[0-9]{10}$/;

        if (phoneNo && !phonePattern.test(phoneNo)) {
            setStatus("Please enter a valid 10-digit phone number.");
            return;
        }

        setStatus("Sending...");



        try {
            const now = new Date();

            const submittedDate = now.toLocaleDateString("en-IN", {
                timeZone: "Asia/Kolkata",
                day: "2-digit",
                month: "2-digit",
                year: "numeric"
            })

            const submittedTime = now.toLocaleTimeString("en-IN", {
                timeZone: "Asia/Kolkata",
                hour: "2-digit",
                minute: "2-digit",
                hour12: true
            })

            await emailjs.send(
                "service_svdzojf",
                "template_rmjgdk9",
                {
                    user_name: name,
                    user_phone: phoneNo,
                    user_mail: mail,
                    message: message,
                    submitted_date: submittedDate,
                    submitted_time: submittedTime

                },
                {
                    publicKey:"0OvauyMsDlG8tQJ4J",
                }
            )

            setStatus(
                "Your message has been sent successfully!"
            )

            setName("")
            setPhoneNo("")
            setMail("")
            setMessage("")

        }

        catch (error) {
            setStatus("Unable to send your message. Please try again.")
        }
    }


    return(
        <section id="contact">

            <div className="contactCards">
                <div className="contactTitle">
                    <h2>LETS'S CONNECT</h2>
                    <p>Have a project in mind or looking to grow your business online? I'd love to hear from you. Let's connect and turn your ideas into something meaningful.</p>
                
                </div>

                <div className="contact-Data">

                    {
                        ContactDetials.map((detials,index) =>(
                            <a href={detials.link}

                            target="_blank"
                            key={index}
                            className="contact-detials">
                                <div className="contact-icon">
                                    {<i className={detials.icon}>
                                    </i>}
                                </div>
                                
                                <div className="detials">
                                    <span>{detials.name}</span>
                                    <p>{detials.data}</p>
                                </div>
                                
                                </a>
                        ))
                    }
                </div>
                

                <div className="contact-Link">
                    <h3>Connect With Me</h3>

                    <div className="contact-LinkIcons">
                    {
                        LinkData.map((link,index) => (
                            <a href={link.link}
                            key={index}
                            
                            
                            >
                                <i className={link.icon}></i>
                            </a>
                        ))
                    }

                    </div>


                </div>

                
            </div>

            <div className="contactForm">
                
                <form onSubmit={handleSubmit}>

                    <input type="text" 
                    placeholder="Name" 
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}/>

                    <input type="tel" placeholder="Phone No"
                    value={phoneNo}
                    onChange={(e) => setPhoneNo(e.target.value)}
                    maxLength={10}
                    required/>

                    <input type="email" 
                    placeholder="E-mail"
                    value={mail}
                    onChange={(e) => setMail(e.target.value)}/>

                    <textarea class="form-control" 
                    name="" id="userMessage" 
                    rows="5" 
                    placeholder="Message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}></textarea>


                    {
                         (status
                            &&
                            <p className="mailStatus">{status}</p>
                        )
                    }

                    <button type="submit"><span>Submit</span></button>
            
                </form>

                <div className="corner-circle"></div>

            </div>

        </section>
    )
}