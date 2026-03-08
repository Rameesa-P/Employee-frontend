import React, { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { updateEmployeeAPI } from '../../services/allAPI'


function EditEmployee() {
  const { id } = useParams()
  const [employee, setEmployee] = useState({ name: "", email: "", phone: "", department: "", role: "", joiningDate: ""})
   const navigate = useNavigate()

  const handleUpdate = async(e)=>{
  e.preventDefault()

  const res = await updateEmployeeAPI(id,employee)

  if(res.status === 200){
    alert("Employee Updated")
    navigate('/')
  }
}
  
  return (
    <div>
      <div className="min-h-screen bg-gray-100 flex justify-center items-center">

      <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-xl">

        <h2 className="text-2xl font-bold text-center mb-6">
          Edit Employee
        </h2>

        <form className="space-y-4">
         <div>
            <label className="block text-gray-700 mb-1">Name</label>
            <input   type="text" value={employee.name} onChange={(e)=>setEmployee({...employee,name:e.target.value})}
             placeholder="Enter employee name"
              className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>
          <div>
            <label className="block text-gray-700 mb-1">Email</label>
            <input value={employee.email}onChange={(e)=>setEmployee({...employee,email:e.target.value})}
             type="email"
              placeholder="Enter email"
              className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          
          <div>
            <label className="block text-gray-700 mb-1">Phone</label>
            <input value={employee.phone}
             onChange={(e)=>setEmployee({...employee,phone:e.target.value})}
             type="text"
              placeholder="Enter phone number"
              className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

  
          <div>
            <label className="block text-gray-700 mb-1">Department</label>
            <select className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400">
              <option>Select Department</option>
              <option>IT</option>
              <option>HR</option>
              <option>Finance</option>
              <option>Marketing</option>
            </select>
          </div>

          
          <div>
            <label className="block text-gray-700 mb-1">Role</label>
            <input value={employee.role}
               onChange={(e)=>setEmployee({...employee,role:e.target.value})}

              type="text"
              placeholder="Enter role"
              className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

        
          <div>
            <label className="block text-gray-700 mb-1">Joining Date</label>
            <input value={employee.joiningDate}
               onChange={(e)=>setEmployee({...employee,joiningDate:e.target.value})}

              type="date"
              className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

        
          <div className="flex justify-between mt-6">

            <button className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600">
              Cancel
            </button>

            <button onClick={handleUpdate} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
              Update Employee
            </button>

          </div>

        </form>

      </div>

    </div>

    </div>
  )
}

export default EditEmployee