import React from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'


function Home() {
  return (
    <div>
        <Header/>
        <div className="bg-gray-100 py-24 text-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          Employee Directory Management System
        </h1>

        <p className="text-gray-700 mb-8">
          Manage employees easily with authentication and secure access.
        </p>

        <Link to="/login" className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700" >
          Get Started
        </Link>
        
      </div>
        

        <Footer/>
    </div>
  )
}

export default Home