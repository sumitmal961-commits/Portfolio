import React from 'react'
import './Skills.css'
import html from '../../assets/images/html.svg'
import css from '../../assets/images/CSS.svg'
import bootstrap from '../../assets/images/Bootstrap.svg'
import java from '../../assets/images/JS.svg'
import act from '../../assets/images/React.svg'
import talwind from '../../assets/images/Talwind.svg'
import material from '../../assets/images/MaterialUI.svg'
import git from '../../assets/images/git.svg'
import mongo from '../../assets/images/mongoDB.svg'

function Skills() {

  const logos = [
    { image: html, name: "HTML" },
    { image: css, name: "CSS" },
    { image: bootstrap, name: "Bootstrap" },
    { image: java, name: "JavaScript" },
    { image: act, name: "React" },
    { image: talwind, name: "Tailwind" },
    { image: material, name: "MaterialUI" },
    { image: git, name: "Git" },
    { image: mongo, name: "MongoDB" }
    // bootstrap,
    // act,
    // java,
    // talwind,
    // material
  ];


  return (
    <section className="skills-section">

      <div className="container">

        <div className="skills-title">
          <span>Skills</span>
        </div>

        <div className="logos">
          <div className="logos-slide">
            {logos.map((logo, index) => (
              <div className='skill-logo' key={index} >
                <img src={logo.image} alt={`Logo ${index + 1}`} />
                <p>{logo.name}</p>
              </div>
            ))}
          </div>

          {/* Duplicate slide for continuous animation */}
          <div className="logos-slide">
            {logos.map((logo, index) => (
              <div className='skill-logo' key={index} >
                <img src={logo.image} alt={`Logo ${index + 1}`} />
                <p>{logo.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills