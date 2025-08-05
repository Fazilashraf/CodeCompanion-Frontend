import React from 'react'
import { MDBFooter, MDBContainer, MDBRow, MDBCol, MDBIcon } from 'mdb-react-ui-kit';
import { FaLaptopCode } from "react-icons/fa";

function Footer() {
  return (
    <div>
      <MDBFooter bgColor='light' className='text-center text-lg-start'>
        <section className='d-flex justify-content-center justify-content-lg-between p-4 border-bottom'>
          <div className='me-5 d-none d-lg-block'>
            <span>Get connected with us on social networks:</span>
          </div>

          <div>
            <a href='' className='me-4'>
              <MDBIcon fab icon="facebook-f" />
            </a>
            <a href='' className='me-4'>
              <MDBIcon fab icon="twitter" />
            </a>
            <a href='' className='me-4'>
              <MDBIcon fab icon="google" />
            </a>
            <a href='' className='me-4'>
              <MDBIcon fab icon="instagram" />
            </a>
            <a href='' className='me-4'>
              <MDBIcon fab icon="linkedin" />
            </a>
            <a href='' className='me-4'>
              <MDBIcon fab icon="github" />
            </a>
          </div>
        </section>

        <section className=''>
          <MDBContainer className='text-center text-md-start mt-5'>
            <MDBRow className='mt-3'>
              <MDBCol md="3" lg="4" xl="3" className='mx-auto mb-4'>
                <h6 className='text-uppercase fw-bold mb-4'>
                  <FaLaptopCode className='fs-4 me-2' />
                  CodeCompanion
                </h6>
                <p>
                  A CodeCompanion website is a digital platform designed to showcase and celebrate innovative projects.
                </p>
              </MDBCol>

              <MDBCol md="2" lg="2" xl="2" className='mx-auto mb-4'>
                <h6 className='text-uppercase fw-bold mb-4'>Products</h6>
                <p>
                  <a href='#!' className='text-reset'>
                    Angular
                  </a>
                </p>
                <p>
                  <a href='#!' className='text-reset'>
                    React
                  </a>
                </p>
                <p>
                  <a href='#!' className='text-reset'>
                    MongoDB
                  </a>
                </p>
                <p>
                  <a href='#!' className='text-reset'>
                    Express JS
                  </a>
                </p>
              </MDBCol>

              <MDBCol md="3" lg="2" xl="2" className='mx-auto mb-4'>
                <h6 className='text-uppercase fw-bold mb-4'>Useful links</h6>
                <p>
                  <a href='/' className='text-reset'>
                    Home
                  </a>
                </p>
                <p>
                  <a href='/register' className='text-reset'>
                    Register
                  </a>
                </p>
                <p>
                  <a href='/login' className='text-reset'>
                    Login
                  </a>
                </p>
                <p>
                  <a href='/dashboard' className='text-reset'>
                    Dashboard
                  </a>
                </p>
              </MDBCol>

              <MDBCol md="4" lg="3" xl="3" className='mx-auto mb-md-0 mb-4'>
                <h6 className='text-uppercase fw-bold mb-4'>Contact</h6>
                <p>
                  <MDBIcon icon="home" className="me-2" />
                  New York, NY 10012, US
                </p>
                <p>
                  <MDBIcon icon="envelope" className="me-2" />
                  projectfair@gmail.com
                </p>
                <p>
                  <MDBIcon icon="phone" className="me-3" /> + 01 234 567 88
                </p>
                <p>
                  <MDBIcon icon="print" className="me-3" /> + 01 234 567 89
                </p>
              </MDBCol>
            </MDBRow>
          </MDBContainer>
        </section>

        <div className='text-center p-4' style={{ backgroundColor: 'rgba(0, 0, 0, 0.15)' }}>
          © 2024 Copyright@
          <a style={{ textDecoration: 'none' }} className='text-reset fw-bold' href='https://mdbootstrap.com/'>
            projectfair.com
          </a>
        </div>
      </MDBFooter>
    </div>
  )
}

export default Footer