import React from 'react'
import './About.css'


function About() {
  return (
    <section className='about-section'>

      <div className='container'>
        <div className='row '>
          <div className='col-xl-7 col-md-12 col-lg-7 col-12 about-text'>
            <h2>WHO I AM?</h2>
            <p>My name is SUMIT MAL. I am a professional and enthusiastic programmer in my daily life. I am a quick learner with a self-learning attitude. I love to learn and explore new technologies and am passionate about problem-solving. I love almost all the stacks of web application development and love to make the web more open to the world.I love working across different areas of web development, from crafting beautiful frontend experiences to developing robust backend systems. I'm passionate about problem-solving, writing clean and maintainable code, and continuously improving my development skills.I believe that learning never stops in technology. That's why I always enjoy experimenting with new tools, frameworks, and technologies to expand my knowledge and become a better developer.Beyond coding, I'm passionate about contributing to the developer community, sharing knowledge, collaborating with like-minded people, and making the web more accessible and open to everyone. My core skill is based on JavaScript and I love to do most of the things using JavaScript. I am available for any kind of job opportunity that suits my skills and interests.</p>
          </div>
          <div className='col-xl-5 col-md-12 col-lg-5 col-12 about-image'>
            <img src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPK7htwFms0OB3PRasdszynK-2j017DiV_txESQbkXLw&s=10' alt='Profile' />
            <div className='about-label'>ABOUT ME</div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default About