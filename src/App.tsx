import About from "./components/About"
import Contact from "./components/Contact"
import CTA from "./components/CTA"
import Footer from "./components/Footer"
import Hero from "./components/Hero"
import Navbar from "./components/Navbar"
import Partners from "./components/Partners"
import Pricing from "./components/Pricing"
import Process from "./components/Process"
import Services from "./components/Services"
import Testimonials from "./components/Testimonials"
import Works from "./components/Works"
// import "./index.css"
function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <About/>
      <Works/>
      <Services/>
      <Partners/>
      <Process/>
      <Pricing/>
      <Contact/>
      <Testimonials/>
      <CTA/>
      <Footer/>
    </div>
  )
}

export default App
