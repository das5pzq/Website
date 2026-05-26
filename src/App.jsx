import './App.css'
import Navbar from './Navbar'
import CarouselGames from './components/Carousel.jsx'
import Profile from './Profile.jsx'
import Footer from './components/footer.jsx'
import Experience from './components/Experience.jsx'
import Pubs from './components/Pubs.jsx'
import Grabber from './components/Grabber.jsx'
import Education from './components/Education.jsx'
import About from './components/About.jsx'
function App() {

  return (
    <>
      <Navbar />

    <div className="home-container">
      <div className="home-grabber">
        <Grabber />
      </div>
      <div className="home-profile">
        <Profile src="/src/assets/me.jpeg" />
      </div>
    </div>
      <CarouselGames />
      <About />
      <Education />
      <Experience />
      <Pubs />
      <Footer />
    </>
  )
}

export default App
