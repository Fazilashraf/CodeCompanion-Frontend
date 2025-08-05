import React, { useContext, useEffect, useState } from 'react'
import AddProject from '../Components/AddProject'
import UserProfile from '../Components/UserProfile'
import ViewProject from '../Components/ViewProject'
import {AuthContextResponse} from '../ContextAPI/AuthContext'

function Dashboard() {
  //To hold the username from session storage
  const [username, setUsername] = useState('')

  const {isAuthorized,setIsAuthorized} = useContext(AuthContextResponse)

  useEffect(() => {
    if(sessionStorage.getItem("token")){
      setIsAuthorized(true)
    }
    else{
      setIsAuthorized(false)
    }
    setUsername(sessionStorage.getItem("username"))
  }, [isAuthorized])
    console.log(isAuthorized);
    
  return (
    <>
      <div>
        <div className="row p-5">
          <h3>Welcome <span className='text-info'>{username}</span></h3>
        </div>

        <div className="row p-5">
          <div className="col-8">
            <div className="row">
              <div className="col-6">
                <h4>My Projects</h4>
              </div>
              <div className="col-6">
                <AddProject />
              </div>
            </div>
            <div className="row">
              <ViewProject />
            </div>
          </div>
          <div className="col-4">
            <UserProfile />
          </div>
        </div>
      </div>
    </>
  )
}

export default Dashboard