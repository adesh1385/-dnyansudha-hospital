import Navbar from './components/Navbar'
import Hero from './sections/Hero'
import About from './sections/About'
import Services from './sections/Services'
import Facilities from './sections/Facilities'
import Gallery from './sections/Gallery'
import Appointment from './sections/Appointment'
import Contact from './sections/Contact'
import Footer from './components/Footer'
import FloatingActions from './components/FloatingActions'
import './App.css'

function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Facilities />
        <Gallery />
        <Appointment />
        <Contact />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  )
}

export default App
