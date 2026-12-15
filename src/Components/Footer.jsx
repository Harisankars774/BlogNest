
import React from 'react'
import { FaFacebook, FaInstagram, FaTwitter, FaWhatsapp, FaPhone, FaEnvelope } from 'react-icons/fa'
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <>
      <div style={{ backgroundColor: '#3D405B' }} className="text-white mt-5">

        <div className="container py-5">
          <div className="row g-4">

          
            <div className="col-md-5 mb-3">
              <h4 className="text-info fw-bold mb-3">BlogNest</h4>
              <p className="text-light" style={{ textAlign: 'justify', lineHeight: '1.8' }}>
                BlogNest is an engaging blog management platform where users can explore a wide range of interesting articles, share their knowledge and creativity by publishing their own blogs, interact with content through likes and views, and save their favourite reads for easy access anytime.
              </p>
            </div>

            <div className="col-md-3 mb-3">
              <h5 className="text-info fw-bold mb-3">Quick Links</h5>

              <div className="d-flex flex-column gap-3">
                <Link to={'/'} className="text-light text-decoration-none">
                  Home
                </Link>

                <Link to={'/add-blog'} className="text-light text-decoration-none">
                  Add Blog
                </Link>

                <Link to={'/saved'} className="text-light text-decoration-none">
                  Saved Blogs
                </Link>
              </div>
            </div>

            
            <div className="col-md-4 mb-3">
              <h5 className="text-info fw-bold mb-3">Contact Us</h5>

              <p className="mb-3">
                <FaPhone className="me-2 text-info" />
                +91 8590403205
              </p>

              <p className="mb-4">
                <FaEnvelope className="me-2 text-info" />
                Blognest2026@gmail.com
              </p>

              <h6 className="text-info mb-3">Follow Us</h6>

              <div className="d-flex gap-4 fs-4">
                <FaFacebook />
                <FaInstagram />
                <FaTwitter />
                <FaWhatsapp />
              </div>
            </div>

          </div>
        </div>

        <div className="text-center py-3 border-top border-secondary">
          <p className="mb-0">
            &copy; 2026 BlogNest | All Rights Reserved
          </p>
        </div>

      </div>
    </>
  )
}

export default Footer
