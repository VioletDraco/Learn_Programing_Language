import './App.css'
import NavBar from './Komponents/NavBar'
import Hero from './Komponents/Hero'
import About from './Komponents/About'
import Projects from './Komponents/Projects'
import Contact from './Komponents/Contact'
import Footer from './Komponents/Footer'

function App() {
  return (
    <>
      <NavBar/>
      <main>
        <Hero/>
        <About/>
        <Projects/>
        <Contact/>
      </main>
      <Footer/>
    </>
  )
}

export default App
