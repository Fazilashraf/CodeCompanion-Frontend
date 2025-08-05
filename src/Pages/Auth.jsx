import React, { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { loginAPI, registerAPI } from '../../services/allAPI';
  import { ToastContainer, toast } from 'react-toastify';
  import 'react-toastify/dist/ReactToastify.css';
import Login from './Login.png'


function Auth({ register }) {

  const [userDetails, setUserDetails] = useState({
    username: "",
    email: "",
    password: ""
  })

  const navigate = useNavigate()
  const handleRegister = async () => {
    console.log(userDetails);

    const { username, email, password } = userDetails
    if (!username || !email || !password) {
      toast.warn('Please fill the form', {
        position: "top-center",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark ",
      });
    }
    else {
      try {
        //API Fetching
        const response = await registerAPI(userDetails)
        console.log(response);
        if (response.status == 200) {
          toast.success(response.data, {
            position: "top-center",
            autoClose: 2000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark ",
          });

          setTimeout(() => {
            navigate('/login')
          }, 2500)

        }


        else {
          toast.error(response.response.data.message, {
            position: "top-center",
            autoClose: 3000,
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

      }
    }



  }

  const handleLogin = async () => {
    console.log(userDetails);

    const { email, password } = userDetails
    if (!email || !password) {
      toast.warn('Please fill the form', {
        position: "top-center",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark ",
      });
    }
    else {
      try {
        //API Fetching
        const response = await loginAPI(userDetails)
        console.log(response);
        if (response.status == 200) {
          toast.success('Login Successful', {
            position: "top-center",
            autoClose: 2000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark ",
          });
          setTimeout(() => {
            navigate('/')
          }, 2500)

          //To store usernmae in session storage
          sessionStorage.setItem("username", response.data.currentUser.username)
          sessionStorage.setItem("token", response.data.token)
        }
        else {
          toast.error(response.response.data, {
            position: "top-center",
            autoClose: 2000,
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

      }
    }



  }
  return (
    <div>
      <div className="row">
        <div className="col-5 p-2 ms-3">
          <img className='mx-5' width={400} src={Login} alt="" />
        </div>
        <div className="col-6 p-5 mt-4">
          <h4 className='text-center'>Project Fair</h4>
          <h6 className='mb-3'>Sign {
            register ? "Up" : "In"
          }</h6>
          {
            register && <input onChange={(e) => setUserDetails({ ...userDetails, username: e.target.value })} className='form-control mb-3' type="text" name="" id="" placeholder='UserName' />
          }
          <input onChange={(e) => setUserDetails({ ...userDetails, email: e.target.value })} className='form-control mb-3' type="email" name="" id="" placeholder='Email' />
          <input onChange={(e) => setUserDetails({ ...userDetails, password: e.target.value })} className='form-control mb-3' type="password" name="" id="" placeholder='Password' />
          {
            register ?
              <div>
                <button onClick={handleRegister} className='btn btn-outline-primary mt-3'>Sign Up</button>
                <p className='mt-3'>Already Registered ? <Link to={'/login'}>Login Now</Link></p>
              </div>
              :
              <div>
                <button onClick={handleLogin} className='btn btn-outline-warning mt-3'>Log In</button>
                <p className='mt-3'>New to Here ? <Link to={'/register'}>Register Now</Link></p>
              </div>
          }
        </div>
      </div>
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

export default Auth