import React, { useEffect, useState } from 'react'
import { allUserProjectAPI } from '../../services/allAPI';
import ProjectCard from '../Components/ProjectCard';
import { FaSearch } from "react-icons/fa";


function Projects() {

  const [token, setToken] = useState("");
  const [alluserProject, setAllUserProject] = useState([]);
  const [searchKey, setSearchKey] = useState("");   // ✅ declared before usage
  const [category, setCategory] = useState("");
  const [difficulty, setDifficulty] = useState("");

  const getAllUserProjects = async () => {
    if (token) {
      const reqHeader = {
        "Content-type": "multipart/form-data",
        "Authorization": `Bearer ${token}`,
      };

      try {
        const response = await allUserProjectAPI(searchKey, category, difficulty, reqHeader);
        setAllUserProject(response.data);
      } catch (err) {
        console.log(err);
      }
    }
  };

  useEffect(() => {
    const storedToken = sessionStorage.getItem("token");
    setToken(storedToken);
  }, []);

  useEffect(() => {
    if (token) {
      getAllUserProjects();
    }
  }, [searchKey, category, difficulty, token]);

  return (
    <>
      <div>
        <div className='container'>
          <h3 className='text-center mt-4'>All Projects</h3>
          <div className="row mt-5 mb-5 ms-5">
            <div className="col">
              <input onChange={e => setSearchKey(e.target.value)} style={{ width: 700, marginLeft: 100 }} className='form-control' type="search" name="" id="" placeholder='Search By Technology' />
            </div>
            <div className="col">
              <button className='btn btn-light' style={{ width: 50, height: 35 }}><FaSearch /></button>
            </div>
          </div>
        </div>

        <div className="container-fluid">
          <div className="row">
            {/* Sidebar - 3 columns wide */}
            <div className="col-md-3 p-4" style={{ minHeight: '100vh' }}>
              {/* Category Filter */}
              <select
                className="form-select mt-2"
                value={category}
                onChange={e => setCategory(e.target.value)}
              >
                <option value="">All Categories</option>
                <option value="Tools">Tools</option>
                <option value="Games">Games</option>
                <option value="UI Clones">UI Clones</option>
                <option value="Frontend Only">Frontend Only</option>
                <option value="Full Stack">Full Stack</option>
                <option value="Auth-Based">Auth-Based</option>
                <option value="Productivity">Productivity</option>
                <option value="Data Display">Data Display</option>
                <option value="Learning/Educational">Learning/Educational</option>
                <option value="Mini Projects">Mini Projects</option>
              </select>

              {/* Difficulty Filter */}
              <select
                className="form-select mt-4"
                value={difficulty}
                onChange={e => setDifficulty(e.target.value)}
              >
                <option value="">All Difficulties</option>
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </select>
            </div>



            {/* Project Cards Section - 9 columns wide */}
            <div className="col-md-9 p-4">
              <h3 className="mb-4 ms-4">All Projects</h3>
              {
                alluserProject.length > 0 ? (
                  <div className="d-flex flex-wrap gap-4 ms-4">
                    {alluserProject.map(project => (
                      <ProjectCard project={project} key={project._id} />
                    ))}
                  </div>
                ) : (
                  <p>No projects found</p>
                )
              }
            </div>
          </div>
        </div>



      </div>
    </>
  )
}

export default Projects