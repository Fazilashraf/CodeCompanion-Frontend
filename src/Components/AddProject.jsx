import React, { useEffect, useContext } from 'react'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { FaCloudUploadAlt } from "react-icons/fa";
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form';
import { addProjectAPI } from '../../services/allAPI';
import { addProjectContextResponse } from '../ContextAPI/ContextShare';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function AddProject() {
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  //convert image to URL
  const [preview, setPreview] = useState('')

  const [projectDetails, setProjectDetails] = useState({
    title: "",
    language: "",
    github: "",
    website: "",
    difficulty: "",
    category: "",
    overview: "",
    projectImg: ""
  })


  const { addContext, setAddContext } = useContext(addProjectContextResponse)

  useEffect(() => {
    if (projectDetails.projectImg) {
      setPreview(URL.createObjectURL(projectDetails.projectImg))
    }
  }, [projectDetails.projectImg])

  const handleAddProject = async () => {
    console.log(projectDetails);
    const { title, language, github, website, overview, projectImg, difficulty, category } = projectDetails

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
          const response = await addProjectAPI(reqBody, reqHeader)
          console.log(response);
          setAddContext(response.data)
          if (response.status == 200) {
            toast.success("project added succesfully", {
              position: "top-center",
              autoClose: 4000,
              hideProgressBar: false,
              closeOnClick: true,
              pauseOnHover: true,
              draggable: true,
              progress: undefined,
              theme: "dark ",
            });
            setProjectDetails({
              title: "",
              language: "",
              github: "",
              website: "",
              difficulty: "",
              category: "",
              overview: "",
              projectImg: ""
            })
            handleClose()
          }
          else {
            toast.warning(response.response.data, {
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

        }
        catch (err) {
          console.log(err);

        }
      }
    }

  }
  return (
    <div>
      <button onClick={handleShow} className='btn btn-outline-warning'>Add Project <FaCloudUploadAlt className='fs-3 me-2' /></button>

      <Modal
        show={show}
        onHide={handleClose}
        backdrop="static"
        keyboard={false}
        size='lg'
      >
        <Modal.Header closeButton>
          <Modal.Title>Add Project</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="row">
            <div className="col-6">
              <label>
                <input onChange={e => setProjectDetails({ ...projectDetails, projectImg: e.target.files[0] })} style={{ display: 'none' }} type="file" name="" id="" />
                <img src={preview ? preview : "https://cdni.iconscout.com/illustration/premium/thumb/add-photo-illustration-download-in-svg-png-gif-file-formats--like-logo-global-social-media-pack-design-development-illustrations-2215267.png?f=webp"} width={'350px'} alt="" />
                {/* <img width={400} height={350} src={preview ? preview : "https://png.pngtree.com/png-vector/20220706/ourmid/pngtree-project-management-png-image_5687733.png"} alt="" /> */}
              </label>
              <p className='text-danger fw-bolder'>*Only allows following file format : png, jpeg, jpg</p>
            </div>
            <div className="col-6 p-4">
              <input onChange={e => setProjectDetails({ ...projectDetails, title: e.target.value })} className='form-control mb-3' type="text" name="" id="" placeholder='Title' />
              <input onChange={e => setProjectDetails({ ...projectDetails, language: e.target.value })} className='form-control mb-3' type="text" name="" id="" placeholder='Languages' />
              <input onChange={e => setProjectDetails({ ...projectDetails, github: e.target.value })} className='form-control mb-3' type="text" name="" id="" placeholder='GitHub' />
              <input onChange={e => setProjectDetails({ ...projectDetails, website: e.target.value })} className='form-control mb-3' type="text" name="" id="" placeholder='Website' />

              <select onChange={e => setProjectDetails({ ...projectDetails, difficulty: e.target.value })} className='form-control mb-3'>
                <option value="">Select Difficulty</option>
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </select>

              <input onChange={e => setProjectDetails({ ...projectDetails, category: e.target.value })} className='form-control mb-3' type="text" name="" id="" placeholder='Category' />

              <textarea onChange={e => setProjectDetails({ ...projectDetails, overview: e.target.value })} style={{ height: 120 }} className='form-control' name="" id="" placeholder='Overview'></textarea>
            </div>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Cancel
          </Button>
          <Button onClick={handleAddProject} variant="warning">Upload</Button>
        </Modal.Footer>
      </Modal>
    </div>
  )
}

export default AddProject