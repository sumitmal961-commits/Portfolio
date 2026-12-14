import React, { useEffect, useState } from 'react'
import './Banner.css'
import Card from '../Card/Card'
import About from '../About/About';
import Skills from '../Skills/Skills';
import Project from '../Projects/Project';
import Edu from '../Education/Edu';
import Contact from '../Contact/Contact';
import { Link } from 'react-router-dom';

function Banner() {

  const words = ["Software Developer.", "React Developer.", "Full Stack Developer."];

  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[wordIndex];

    const typingSpeed = isDeleting ? 70 : 120;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setText(currentWord.substring(0, text.length + 1));

        if (text.length + 1 === currentWord.length) {
          setTimeout(() => setIsDeleting(true), 1000);
        }
      } else {
        setText(currentWord.substring(0, text.length - 1));

        if (text.length === 0) {
          setIsDeleting(false);
          setWordIndex((prev) => (prev + 1) % words.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [text, isDeleting, wordIndex]);

  return (
    <>
      <section className='hero' id='about'>
        <div className='container'>
          <div className="row">
            <div className='hero-left col-xl-6 col-lg-6 col-md-12 col-12'>

              <div class="static-txt"> <h1>Hello,<br />This is <span className='pink'> SUMIT MAL </span>, I'm a <br /> Professional </h1>
                <h1>
                  <span className="green">{text}</span>
                  <span className="cursor">|</span>
                </h1>
              </div>



              <div className='socials'>
              
                 <a href='https://github.com/sumitmal961-commits' target='_blank' className=''><i class="fa-brands fa-github"></i></a>
                <a  href="https://wa.me/9967732894" target='_blank' rel="noopener noreferrer" className=''><i class="fa-brands fa-whatsapp"></i></a>
                <a href="https://www.linkedin.com/in/sumit-mal-5671992b5/"><i class="fa-brands fa-linkedin"></i></a>
              </div>

              <div className='buttons'>
                <Link to={'/contact'}><button className='contact'>CONTACT ME <i class="fa-solid fa-circle-user"></i></button></Link>
                <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
                  <button className="resume">
                    GET RESUME <i className="fa-solid fa-arrow-down"></i>
                  </button>
                </a>
              </div>
            </div>

            <div className='col-xl-6 col-lg-6 col-md-12 col-12'>
              <Card />
            </div>
          </div>
        </div>
      </section>

      <About />
      <Skills />
      <Project />
      <Edu />
      <Contact />
    </>
  )
}

export default Banner
