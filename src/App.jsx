import About from "./Components/About"
import Contact from "./Components/Contact"
import CustomCursor from "./Components/CustomCursor"
import FooterSection from "./Components/Footer"
import Home from "./Components/Home"
import NavBar from "./Components/Navbar"
import TechStack from "./Components/TechStack"
import Works from "./Components/Works"



export default function App(){
  return(
    <>
      <CustomCursor />
      <NavBar />
      <Home />
      <About />
      <Works />
      <TechStack />
      <Contact />
      <FooterSection />
      
      
      
    </>

  )
}