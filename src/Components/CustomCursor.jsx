import { useEffect, useState, useRef } from "react"
import gsap from "gsap";


 export default function CustomCursor(){

    const cursorRef = useRef(null)
    
    const textRef = useRef(null)

    useEffect(()=>{
        
        const cursor= cursorRef.current;
        
        const xTo = gsap.quickTo(
            cursor,
            "x",{
                duration: 0.5, ease:"power3"
            }
        )

        const yTo = gsap.quickTo(
            cursor,
            "y",{
                duration: 0.5, ease:"power3"
            }
        )
        

        const move = (e) => {
            xTo(e.clientX);
            yTo(e.clientY);
        }


        window.addEventListener("mousemove", move)

        return() =>{
            window.removeEventListener('mouseover',move)
        }
    },[])

    {/* 

    const [position,setPosition]=useState({x:0,y:0})

    useEffect(()=>{
        const moveCursor = (e) =>{
            setPosition({x:e.clientX, y:e.clientY})
        };

        window.addEventListener('mousemove',moveCursor);

        return() =>{
            window.removeEventListener('mouseover',moveCursor)
        }
    },[])
*/}
    return(
        <div className="cursor-dot"
        ref={cursorRef}>
            <span ref={textRef}
            className="cursor">

            </span>

        </div>
    )
}