import React from 'react'
import './Footer.css'

function Footer() {

    const goToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    return (
        <>
        <footer className='footer'>
            <div className='container-fluid'>
                <div className='footer-content'>
                    <div className='copyright'>
                        <i class="fa-regular fa-copyright"></i> Developer Portfolio by {""}
                        <span>Sumit Mal</span>
                    </div>
                </div>
            </div>
        </footer>
        <button className='back-to-top' onClick={goToTop}><i class="fa-solid fa-arrow-up"></i></button>
      </>  
    )
    
}

export default Footer