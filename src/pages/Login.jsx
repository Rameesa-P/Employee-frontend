import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { loginAPI } from '../../services/allAPI'




function Login() {
  const [userDetails,setUserDetails]=useState({ email: '', password: '' })
  const navigate = useNavigate()

    const handleLogin = async (e) => {
  e.preventDefault()
  const { email, password } = userDetails

  if (email && password) {
    try {
      const result = await loginAPI(userDetails)
      console.log(result)

      // SUCCESS
      if (result.status === 200) {
        toast.success("Login successful")
        sessionStorage.setItem("user", JSON.stringify(result.data.user))
        sessionStorage.setItem("token", result.data.token)

        setTimeout(() => {
          if (result.data.user.role === 'user') {
            navigate('/dashboard')
          } else {
            navigate('/')
          }
        }, 1200)

        return
      }

    } catch (error) {
      console.log(error)

      
      if (error.response?.status === 401) {
        toast.warning(error.response.data)
      }
      else if (error.response?.status === 404) {
        toast.warning(error.response.data)
      }

    
      else {
        toast.error("Something went wrong")
      }

      setUserDetails({ name: '', email: '', password: '' })
    }
  } 
  else {
    toast.warning("Please fill the form")
  }
}
  return (
    <div>

    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">

        <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
          Login
        </h2>

        <form className="space-y-4">

          <div>
            <label className="block text-gray-600 mb-1">Email</label>

            <input value={userDetails.email} onChange={(e) => setUserDetails({ ...userDetails, email: e.target.value })} 
              type="email"
              placeholder="Enter your email"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-gray-600 mb-1">Password</label>

            <input value={userDetails.password} onChange={(e) => setUserDetails({ ...userDetails, password: e.target.value })}  type="password" placeholder="Enter your password"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button onClick={(e) =>handleLogin(e)}
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Login
          </button>

        </form>

        <p className="text-center text-gray-600 mt-4">
          Don't have an account?
          <Link to="/register" className="text-blue-600 ml-1 hover:underline">
            Register
          </Link>
        </p>

      </div>

    </div>

    </div>
  )
}

export default Login