import React from 'react'
import { Link } from 'react-router-dom'


function Header() {
    
  return (
    <div>
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between bg-blue-400 ">

        
        <h1 className="text-2xl font-bold text-white">
          Employee Directory
        </h1>
        <nav className="space-x-6">
          <Link to="/" className="text-gray-700 hover:text-white font-medium">
            Home
          </Link>

          <Link to="/login" className="text-gray-700 hover:text-white font-medium">
            Login
          </Link>

          <Link to="/register" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
            Register
          </Link>
        </nav>

      </div>

    </div>
  )
}

export default Header