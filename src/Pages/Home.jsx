import React, { useContext, useEffect, useState } from 'react'
import ProjectCard from '../Components/ProjectCard'
import { Link } from 'react-router-dom'
import { getHomeProjectAPI } from '../../services/allAPI'
import pic01 from './homeImg.png'
import {
  MDBBtn
} from 'mdb-react-ui-kit';
import { AuthContextResponse } from '../ContextAPI/AuthContext'

function Home() {

  const [token, setToken] = useState("")
  const [homeProject, setHomeproject] = useState([])

  const { isAuthorized, setIsAuthorized } = useContext(AuthContextResponse)

  const getHomeProjects = async () => {
    const response = await getHomeProjectAPI()
    console.log(response);
    if (response.status == 200) {
      setHomeproject(response.data)
    }

  }
  console.log(homeProject);

  useEffect(() => {
    // setToken(sessionStorage.getItem("token"))
    if (sessionStorage.getItem("token")) {
      setIsAuthorized(true)
    }
    else {
      setIsAuthorized(false)
    }

    getHomeProjects()
  }, [isAuthorized])


  return (
    <div>
      <div className='container'>
        <div className="row p-3">
          <div className="col-6 p-5 mt-4">
            <h3 className='mb-3 text-info fs-2'>CodeCompanion</h3>
            <p>
              A CodeCompanion website is a digital platform designed to showcase and celebrate innovative projects. It serves as a virtual gallery where students, researchers, and innovators can exhibit their work through detailed descriptions, images, and videos. The website often includes interactive features like comment sections and live Q&A sessions to foster engagement between project creators and viewers.
            </p>

            {
              isAuthorized ?
                <Link to={'/dashboard'}>
                  <MDBBtn outline color='info' type='submit' className='mb-4'>
                    View Dashboard
                  </MDBBtn>
                </Link>
                :
                <Link to={'/login'}>
                  <MDBBtn outline color='dark' type='submit' className='mb-4'>
                    Get Started
                  </MDBBtn>
                </Link>
            }

          </div>
          <div className="col-6">
            <img className='mt-2 ms-4' src={pic01} alt="" />
          </div>
        </div>
      </div>

      <h3 className='text-center'>Explore Our <span className='text-info'>Library</span></h3>

      <div className="container d-flex mt-4 mb-3">
        {
          homeProject.length > 0 ? homeProject.map(project => (
            <div className="col">
              <ProjectCard project={project} />
            </div>
          )) : "No Projects Found"
        }
      </div>

      <div className="row text-center">
        {
          isAuthorized ?
            <Link to={'/projects'}>
              <button className='btn btn-info w-25 mb-5'>View Project</button>
            </Link>
            : " "
        }
      </div>
    </div>
  )
}

export default Home