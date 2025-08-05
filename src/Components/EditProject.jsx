import React, { useEffect, useContext } from 'react'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form';
import { editProjectAPI } from '../../services/allAPI';
import { editProjectContextResponse } from '../ContextAPI/ContextShare';
import { FaEdit } from "react-icons/fa";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function EditProject({ project }) {

  const { editContext, setEditContext } = useContext(editProjectContextResponse)

  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  //convert image to URL
  const [preview, setPreview] = useState('')

  const [projectDetails, setProjectDetails] = useState({
    id: project._id,
    title: project.title,
    language: project.language,
    github: project.github,
    website: project.website,
    difficulty: project.difficulty,
    category: project.category,
    overview: project.overview,
    projectImg: ""
  })

  useEffect(() => {
    if (projectDetails.projectImg) {
      setPreview(URL.createObjectURL(projectDetails.projectImg))
    }
  }, [projectDetails.projectImg])

  const handleEdit = async () => {
    console.log(projectDetails);
    const { id, title, language, github, website, overview, projectImg, difficulty, category } = projectDetails

    if (!title || !language || !github || !website || !overview || !projectImg || !difficulty || !category) {
      toast.warning("Please fill the form", {
        position: "top-center",
        autoClose: 4000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark ",
      });
    }
    else {

      //Create reqHeader
      const reqBody = new FormData()
      reqBody.append("title", title),
        reqBody.append("language", language),
        reqBody.append("github", github),
        reqBody.append("website", website),
        reqBody.append("difficulty", difficulty),
        reqBody.append("category", category),
        reqBody.append("overview", overview),
        reqBody.append("projectImg", projectImg)

      //creation of reqHEADER
      //const token

      const token = sessionStorage.getItem("token")
      console.log(token);

      if (token) {

        const reqHeader = {
          "Content-type": "multipart/form-data",
          "Authorization": `Bearer ${token}`
        }

        console.log(reqHeader);





        //API Calling
        try {
          const response = await editProjectAPI(id, reqBody, reqHeader)
          console.log(response);
          if (response.status == 200) {
            setEditContext(response.data)
            toast.success("Project updated", {
              position: "top-center",
              autoClose: 4000,
              hideProgressBar: false,
              closeOnClick: true,
              pauseOnHover: true,
              draggable: true,
              progress: undefined,
              theme: "dark ",
            });

            handleClose()
          }
          else {
            alert(response.response.data)
          }

        }
        catch (err) {
          console.log(err);

        }
      }
    }

  }

  return (
    <div>
      <button className='btn btn-outline-info me-2'><FaEdit onClick={handleShow} project={project} className='fs-4' /></button>
      <Modal size='lg' show={show} onHide={handleClose} animation={false}>
        <Modal.Header closeButton>
          <Modal.Title>Edit Project</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="row">
            <div className="col-6">

              <label>

                <input onChange={e => setProjectDetails({ ...projectDetails, projectImg: e.target.files[0] })} type="file" style={{ display: 'none' }} />
                <img src={preview ? preview : "https://cdni.iconscout.com/illustration/premium/thumb/add-photo-illustration-download-in-svg-png-gif-file-formats--like-logo-global-social-media-pack-design-development-illustrations-2215267.png?f=webp"} width={'350px'} alt="" />
              </label>

              <p className='text-danger fw-bolder'> * Only allowed following type format -  .png, .jpeg, .jpg </p>
            </div>
            <div className="col-6">

              <FloatingLabel
                controlId="floatingInput"
                label="Title"
                className="mb-3">
                <Form.Control value={projectDetails.title} onChange={e => setProjectDetails({ ...projectDetails, title: e.target.value })} type="text" placeholder="Project Title" />
              </FloatingLabel>

              <FloatingLabel
                controlId="floatingInput"
                label="Language"
                className="mb-3">
                <Form.Control value={projectDetails.language} onChange={e => setProjectDetails({ ...projectDetails, language: e.target.value })} type="text" placeholder="Language" />
              </FloatingLabel>

              <FloatingLabel
                controlId="floatingInput"
                label="Github"
                className="mb-3" >
                <Form.Control value={projectDetails.github} onChange={e => setProjectDetails({ ...projectDetails, github: e.target.value })} type="text" placeholder="Github" />
              </FloatingLabel>

              <FloatingLabel
                controlId="floatingInput"
                label="Website"
                className="mb-3">
                <Form.Control value={projectDetails.website} onChange={e => setProjectDetails({ ...projectDetails, website: e.target.value })} type="text" placeholder="Website" />
              </FloatingLabel>

              <FloatingLabel
                controlId="floatingInput"
                label="Difficulty"
                className="mb-3">
                <Form.Control value={projectDetails.difficulty} onChange={e => setProjectDetails({ ...projectDetails, difficulty: e.target.value })} type="text" placeholder="Difficulty" />
              </FloatingLabel>

              <FloatingLabel
                controlId="floatingInput"
                label="Category"
                className="mb-3">
                <Form.Control value={projectDetails.category} onChange={e => setProjectDetails({ ...projectDetails, category: e.target.value })} type="text" placeholder="Category" />
              </FloatingLabel>

              <FloatingLabel
                controlId="floatingInput"
                label="Overview"
                className="mb-3" >
                <Form.Control value={projectDetails.overview} onChange={e => setProjectDetails({ ...projectDetails, overview: e.target.value })} type="text" placeholder="Overview" style={{ height: '100px' }} />
              </FloatingLabel>

            </div>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={handleEdit}>
            Upload
          </Button>
        </Modal.Footer>
      </Modal>

    </div>
  )
}

export default EditProject