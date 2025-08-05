import React, { useEffect, useState, useContext } from 'react'
import { deleteProjectAPI, getuserProjectAPI } from '../../services/allAPI'
import { addProjectContextResponse, editProjectContextResponse } from '../ContextAPI/ContextShare';
import EditProject from '../Components/EditProject';
import { FaLink } from "react-icons/fa6";
import { FaSquareGithub } from "react-icons/fa6";
import { MdDelete } from "react-icons/md";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function ViewProject() {

  const { addContext, setAddContext } = useContext(addProjectContextResponse)
  const { editContext, setEditContext } = useContext(editProjectContextResponse)


  const [token, setToken] = useState("")

  const [projectDetails, setProjectDetails] = useState([])

  const getUserProject = async () => {
    if (token) {
      const reqHeader = {
        "Content-type": "multipart/form-data",
        "Authorization": `Bearer ${token}`,
      }
      const response = await getuserProjectAPI(reqHeader)
      setProjectDetails(response.data)
    }

  }

  const handleDelete = async (projectId) => {
    if (token) {
      const reqHeader = {
        "Content-type": "multipart/form-data",
        "Authorization": `Bearer ${token}`,
      }
      try {
        const deleteProject = await deleteProjectAPI(projectId, reqHeader)
        console.log(deleteProject);
        toast.error("Project deleted", {
                position: "top-center",
                autoClose: 4000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "dark ",
              });
        window.location.reload()
      }
      catch (err) {
        console.log(err);

      }
    }
  }

  useEffect(() => {
    setToken(sessionStorage.getItem("token"))
    getUserProject()
  }, [token, addContext, editContext])

  return (
    <div>
      {
        projectDetails.length > 0 ? projectDetails.map(project => (<div style={{ boxShadow: '4px 3px 3px gray' }} className="row mt-5 rounded p-2 border text-light">
          <div className="col-4">
            <h5 className='mt-2'>{project.title}</h5>
          </div>
          <div className="col d-flex justify-content-end mt-1">

            <EditProject project={project} />
            <a href={project.website}><button className='btn btn-outline-info me-2'><FaLink className='fs-4' /></button></a>
            <a href={project.github}><button className='btn btn-outline-info me-2'><FaSquareGithub className='fs-4' /></button></a>
            <button className='btn btn-outline-danger'><MdDelete onClick={() => handleDelete(project._id)} className='fs-4' /></button>


          </div>
        </div>)) : "No Projects"
      }
      <ToastContainer
        position="top-center"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </div>

  )
}
export default ViewProject