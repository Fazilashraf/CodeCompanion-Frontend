import React, { useState } from 'react'
import {
  MDBCard,
  MDBCardBody,
  MDBCardTitle,
  MDBCardText,
  MDBCardImage,
  MDBBtn,
  MDBRipple
} from 'mdb-react-ui-kit';

import {
  MDBModal,
  MDBModalDialog,
  MDBModalContent,
  MDBModalHeader,
  MDBModalTitle,
  MDBModalBody,
  MDBModalFooter,
} from 'mdb-react-ui-kit';
import { AiOutlineGithub } from "react-icons/ai";
import { FaLink } from "react-icons/fa6";
import { serverUrl } from '../../services/serverUrl';

function ProjectCard({ project }) {
  console.log(project);


  const [basicModal, setBasicModal] = useState(false);

  const toggleOpen = () => setBasicModal(!basicModal);
  return (
    <div>
      <MDBCard style={{ width: '250px' }} className='text-light mb-4 d-flex' background='warning' onClick={toggleOpen}>
        <MDBRipple rippleColor='light' rippleTag='div' className='bg-image hover-overlay'>
          <MDBCardImage style={{ height: '150px' }} src={project ? `${serverUrl}/uploads/${project.projectImg}` : 'https://img.freepik.com/free-vector/developer-activity-concept-illustration_114360-1554.jpg'} fluid alt='...' />
          <a>
            <div className='mask' style={{ backgroundColor: 'rgba(251, 251, 251, 0.15)' }}></div>
          </a>
        </MDBRipple>
        <MDBCardBody>
          <MDBCardTitle>{project.title}</MDBCardTitle>

        </MDBCardBody>
      </MDBCard>
      <MDBModal open={basicModal} onClose={() => setBasicModal(false)} tabIndex='-1'>
        <MDBModalDialog centered size='lg'>
          <MDBModalContent>
            <MDBModalHeader>
              <MDBModalTitle>{project.title}</MDBModalTitle>
              <MDBBtn className='btn-close' color='none' onClick={toggleOpen}></MDBBtn>
            </MDBModalHeader>
            <MDBModalBody>
              <div className="row p-2">
                <div className="col-6">
                  <MDBCardImage src={project ? `${serverUrl}/uploads/${project.projectImg}` : 'https://img.freepik.com/free-vector/developer-activity-concept-illustration_114360-1554.jpg'} fluid alt='...' width={250} className=' rounded mx-4' />
                  <div className='ms-4 mt-3'>
                    <h5>Description</h5>
                    <p style={{ fontSize: 15, textAlign: 'justify' }}>{project.overview}</p>
                  </div>
                </div>
                <div className="col-6">

                  <h5>Technologies :</h5>
                  <p style={{ fontSize: 15, textAlign: 'justify' }}>{project.language}</p>
                  <hr />
                  <h5>Difficulty :</h5>
                  <p style={{ fontSize: 15, textAlign: 'justify' }}>{project.difficulty}</p>
                  <hr />
                  <h5>Category :</h5>
                  <p style={{ fontSize: 15, textAlign: 'justify' }}>{project.category}</p>
                  <hr />
                  <h5>View On</h5>
                </div>
              </div>
            </MDBModalBody>

            <MDBModalFooter>
              <a target='_blank' href={project.github}><AiOutlineGithub className='fs-4 me-3' /></a>
              <a target='_blank' href={project.website}><FaLink style={{ marginRight: 285 }} className='fs-4' /></a>
            </MDBModalFooter>
          </MDBModalContent>
        </MDBModalDialog>
      </MDBModal>
    </div>


  )
}

export default ProjectCard