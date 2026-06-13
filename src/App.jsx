import Navbar from './components/Navbar'
import Hero from './components/Hero'
import WhyChooseUs from './components/WhyChooseUs'
import Programs from './components/Programs'
import Trainers from './components/Trainers'
import Pricing from './components/Pricing'
import Gallery from './components/Gallery'
import Testimonials from './components/Testimonials'
import AppPromotion from './components/AppPromotion'
import Contact from './components/Contact'
import Footer from './components/Footer'
import './App.css'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <WhyChooseUs />
        <Programs />
        <Trainers />
        <Pricing />
        <Gallery />
        <Testimonials />
        <AppPromotion />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
