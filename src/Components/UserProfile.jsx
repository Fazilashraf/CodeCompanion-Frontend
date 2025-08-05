import React, { useEffect } from 'react'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Collapse from 'react-bootstrap/Collapse';
import { IoIosArrowDropdown } from "react-icons/io";
import { getUserDetailsAPI, updateUserAPI } from '../../services/allAPI';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function UserProfile() {

  const [open, setOpen] = useState(false);
  const [username, setUsername] = useState('')

  const [userData, setUserData] = useState({
    github: '',
    linkedIn: '',
    profilePic: ''
  });

  useEffect(() => {
    const fetchUserData = async () => {
      const token = sessionStorage.getItem("token");
      const reqHeader = {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`,
      };

      try {
        const res = await getUserDetailsAPI(reqHeader);
        setUserData({
          github: res.data.github || '',
          linkedIn: res.data.linkedIn || '',
          profilePic: res.data.profilePic || ''
        });
      } catch (err) {
        console.log("Error fetching user details:", err);
      }
    };

    fetchUserData();
  }, []);

  useEffect(() => {
    setUsername(sessionStorage.getItem("username"))
  }, [])


  // Update handler
  const handleUpdate = async () => {
    const token = sessionStorage.getItem("token");
    const reqHeader = {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`
    };

    try {
      const res = await updateUserAPI(userData, reqHeader);
      toast.success("Profile updated!", {
        position: "top-center",
        autoClose: 4000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark ",
      });
      sessionStorage.setItem("currentUser", JSON.stringify(res.data));
    } catch (err) {
      console.log(err);
      toast.error("Failed to update.", {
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
  };

  return (
    <div>
      <Button
        onClick={() => setOpen(!open)}
        aria-controls="example-collapse-text"
        aria-expanded={open}
        style={{ float: 'right' }}
        className='btn btn-info'
      >
        <IoIosArrowDropdown className='fs-5' />
      </Button>
      <Collapse in={open}>
        <div id="example-collapse-text">
          <br />
          <img style={{ borderRadius: '20px' }} className='mb-3' width={150} src={userData.profilePic
            ? `${userData.profilePic}`
            : "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"} alt="" />
          <input className='form-control mb-3' type="text" placeholder='UserName'
            value={username}
            onChange={(e) => setUserData({ ...userData, username: e.target.value })}
          />
          <input className='form-control mb-3' type="text" placeholder='GitHub'
            value={userData.github}
            onChange={(e) => setUserData({ ...userData, github: e.target.value })}
          />
          <input className='form-control mb-3' type="text" placeholder='LinkedIn'
            value={userData.linkedIn}
            onChange={(e) => setUserData({ ...userData, linkedIn: e.target.value })}
          />
          <button className='btn btn-outline-primary' onClick={handleUpdate}>Update</button>
        </div>

      </Collapse>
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

export default UserProfile