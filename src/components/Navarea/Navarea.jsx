import React from 'react'
import './Navarea.css'

function Navarea() {
  return (
    // <div className='portfolio'>
    //     <nav className='navbar'>
    //         <div className='logo'>SUMIT MAL</div>
    //         <div className='nav-links'>
    //             <a href="#about">ABOUT</a>
    //             <a href="#skills">SKILLS</a>
    //             <a href="#education">EDUCATION</a>
    //             <a href="#projects">PROJECTS</a>
    //         </div>
    //     </nav>





    <nav class="navbar navbar-expand-lg navbar-light  portfolio">
      <div class="container">
        <a class="navbar-brand logo" href="/">SUMIT MAL</a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
          <span class="navbar-toggler-icon"><i class="fa-solid fa-bars"></i></span>
        </button>
        <div class="collapse navbar-collapse" id="navbarNav">
          <ul class="navbar-nav ms-auto">
            <li class="nav-item">
              <a class="nav-link active" aria-current="page" href="/about">ABOUT</a>
            </li>
            <li class="nav-item">
              <a class="nav-link" href="/skills">SKILLS</a>
            </li>
            <li class="nav-item">
              <a class="nav-link" href="/educations">EDUCATION</a>
            </li>
            <li class="nav-item">
              <a class="nav-link" href='/projects'>PROJECTS</a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  )
}

export default Navarea