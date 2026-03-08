import React, { useState } from 'react'
import { Link, useNavigate} from 'react-router-dom'
import { registerAPI } from '../../services/allAPI'
import { toast } from 'react-toastify'





function Register() {
   const [userDetails, setUserDetails] = useState({ name: '', email: '', password: '' })
   const navigate = useNavigate()

   const handleRegister = async (e) => {
    e.preventDefault()
    const { name, email, password } = userDetails
    if (name && email && password) {
      //api call
      try {
        const res = await registerAPI(userDetails)
        console.log(res);
        if (res.status == 200) {
          toast.success("registration successfull... please login")
          navigate('/login')
          setUserDetails({ name: '', email: '', password: '' })
        }
        else if (res.status == 409) {
          toast.warning(res.data)
          navigate('/login')
          setUserDetails({ name: '', email: '', password: '' })
        }
        else {
          toast.error("something went wrong......")
          setUserDetails({ name: '', email: '', password: '' })
        }
      } catch (error) {
        console.log(error);


      }
    }
    else {
      toast.warning("please fill the form ")
    }
  }
  return (
    <div>
       <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">

        <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
          Register
        </h2>

        <form className="space-y-4">

           <div>
            <label className="block text-gray-600 mb-1">Name</label>

            <input value={userDetails.name} onChange={(e) => setUserDetails({ ...userDetails, name: e.target.value })}
              type="Name"
              placeholder="Enter your Name"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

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

            <input value={userDetails.password} onChange={(e) => setUserDetails({ ...userDetails, password: e.target.value })} type="password" placeholder="Enter your password"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

         <button onClick={(e) =>handleRegister(e)}
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
            Register
          </button>

        </form>

         <p className="text-center text-gray-600 mt-4">
          Already have an account?
          <Link to="/login" className="text-blue-600 ml-1 hover:underline">
            login
          </Link>
        </p>

      </div>

    </div>
    </div>
  )
}

export default Register