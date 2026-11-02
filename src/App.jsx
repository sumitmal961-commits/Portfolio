import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css'
import Navarea from './components/Navarea/Navarea'
import Banner from './components/Banner/Banner'
import Card from './components/Card/Card'
import About from './components/About/About'
import Skills from './components/Skills/Skills';
import Project from './components/Projects/Project';
import Edu from './components/Education/Edu';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';
import { BrowserRouter, Route, Routes } from 'react-router-dom';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     
    
      

      <BrowserRouter>
        <Navarea />

        <Routes>
          <Route path='/' element={<Banner />} />
          <Route path='/about' element={<About />} />
          <Route path='/skills' element={<Skills />} />
          <Route path='/projects' element={<Project />} />
          <Route path='/educations' element={<Edu />} />
          <Route path='/contact' element={<Contact />} />
        </Routes>

        <Footer />
      </BrowserRouter>
    </>
  )
}

export default App
