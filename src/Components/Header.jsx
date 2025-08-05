import React, { useContext, useState } from 'react'
import {
  MDBContainer,
  MDBNavbar,
  MDBNavbarBrand
} from 'mdb-react-ui-kit';
import { FaLaptopCode } from "react-icons/fa";
import { AuthContextResponse } from '../ContextAPI/AuthContext'
import { useNavigate } from 'react-router-dom';

function Header() {

  const navigate = useNavigate()

  const { isAuthorized, setIsAuthorized } = useContext(AuthContextResponse)

  const handleLogout=()=>{
    sessionStorage.clear()
    navigate('/login')
    window.location.reload()
  }

  return (
    <div>
      <MDBNavbar light className='bg-dark'>
        <MDBContainer fluid>
          <MDBNavbarBrand href='/' className='text-info'>
            <FaLaptopCode className='fs-3 text-info  me-3' />
            CodeCompanion
          </MDBNavbarBrand>
          {
            isAuthorized ? <button onClick={handleLogout} className='btn btn-danger'>Logout</button> : " "
          }
        </MDBContainer>
      </MDBNavbar>
    </div>
  )
}

export default Header