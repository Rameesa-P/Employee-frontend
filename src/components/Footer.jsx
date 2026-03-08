import React from 'react'

function Footer() {
  return (
    <div>
        
      <div className="max-w-7xl bg-blue-400 mx-auto px-6 py-39 grid md:grid-cols-3 gap-8">

        <div>
          <h2 className="text-xl font-semibold text-white mb-3">
            Employee Directory
          </h2>
          <p className="text-mm">
            A simple employee management system built with MERN Stack.
            Manage employees, departments and roles efficiently.
          </p>
        </div>

        
        <div>
          <h2 className="text-lg font-semibold text-white mb-3">
            Quick Links
          </h2>

          <ul className="space-y-2">
            <li className="hover:text-white cursor-pointer">Home</li>
            <li className="hover:text-white cursor-pointer">Login</li>
            <li className="hover:text-white cursor-pointer">Register</li>
          </ul>
        </div>

        
        <div>
          <h2 className="text-lg font-semibold text-white mb-3">
            Contact
          </h2>

          <p>Email: support@directory.com</p>
          <p>Phone: +91 9876543210</p>
          <p>Location: India</p>
        </div>

      </div>

      
     

    </div>
  )
}

export default Footer