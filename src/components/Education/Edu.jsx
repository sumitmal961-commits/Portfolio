import React from 'react'
import './Edu.css'
import eduPic from '../../assets/images/eduPic.png'
import card from '../../assets/images/edu1.jpg'

function Edu() {

    const educate = [
        {
            year: "2023-2026",
            title: "BACHELOR DEGREE",
            college: "Thakur College of Science and Commerce"
        },
        {
            year: "2021-2023",
            title: "HIGHER SECONDARY CERTIFICATE",
            college: "Sardar Vallabhai Patel College - Mira Road"
        },
        {
            year: "2010-2021",
            title: "SECONDARY SCHOOL CERTIFICATE",
            college: "St.Xaviers Group of Schools"
        }
    ]


    return (
        <section className='study'>
            <div className="text-center mb-5">
                <span className="edu-title">
                    Educations
                </span>
            </div>
            <div className='container'>
                <div className='row'>
                    <div className='col-xl-6 col-md-12 col-lg-6 col-12 '>
                        <div className='edu1'>
                            <img src={eduPic} />
                            
                        </div>
                    </div>
                    <div className='col-xl-6 col-md-12 col-lg-6 col-12 edu2'>
                        {educate.map((item, index) => (
                            <div className='education-card' key={index}>
                                <div className='education-year'>{item.year}</div>
                                <div className='education-content'>
                                    <div className='education-icon'>
                                        <i class="fa-solid fa-user-graduate"></i>
                                    </div>
                                    <div className='education-text'>
                                        <h3>{item.title}</h3>
                                        <p>{item.college}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Edu