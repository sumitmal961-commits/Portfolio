import React from 'react'
import './Contact.css'

function Contact() {
    return (
        <section className='contact-section'>
            <div className='container'>
                <h2 className='contact-title'>
                    CONTACT WITH ME
                </h2>
                <div className='row'>
                    <div className='col-xl-6 col-md-12 col-lg-6 col-12'>
                        <div className='contact-form'>
                            <p>If you have any questions or concerns, please don't hesitate to contact me. I am open to any work opportunities that align with my skills and interests.</p>
                            <label>Your Name</label>
                            <input type='text' className='form-control' />
                            <label>Your Email</label>
                            <input type='email' className='form-control email-input' />
                            <label>Your Message</label>
                            <textarea
                                className='form-control message-box' rows="4">
                            </textarea>
                            <button className='send-btn'>SEND MESSAGE <i class="fa-solid fa-share-from-square"></i></button>
                        </div>
                    </div>
                    <div className='col-xl-6 col-md-12 col-lg-6 col-12'>
                        <div className='contact-info'>
                            <div className='info-item'>
                                <span className='info-icon'>
                                    <i class="fa-solid fa-at"></i>
                                </span>
                                <span>sumitmal961@gmail.com</span>
                            </div>
                            <div className='info-item'>
                                <span className='info-icon'>
                                    <i class="fa-solid fa-phone"></i>
                                </span>
                                <span>+91 9967732894</span>
                            </div>
                            <div className='info-item'>
                                <span className='info-icon'>
                                    <i class="fa-solid fa-location-dot"></i>
                                </span>
                                <span>Mumbai, Maharashtra, India</span>
                            </div>
                             <div className='social-icons'>
                                <a href='https://github.com/sumitmal961-commits' target='_blank' className='social'><i class="fa-brands fa-github"></i></a>
                                <a href="https://wa.me/9967732894" target='_blank' rel="noopener noreferrer" className='social'><i class="fa-brands fa-whatsapp"></i></a>
                                <a href="https://www.linkedin.com/in/sumit-mal-5671992b5/" className='social' target='_blank'><i class="fa-brands fa-linkedin"></i></a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className='vertical-contact'>CONTACT</div>
        </section >
    )
}

export default Contact
