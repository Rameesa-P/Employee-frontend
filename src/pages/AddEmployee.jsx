import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { addEmployeeAPI } from '../../services/allAPI'
import { toast } from 'react-toastify'



function AddEmployee() {
  const [addEmploye,setAddEmploye]=useState({name:"",email:"",phone:"",department:"",role:"",joiningDate:""})

  const handleAddEmployee = async (e) => {
  e.preventDefault()

  const { name, email, phone, department, role, joiningDate } =addEmploye

  if (name && email && phone && department && role && joiningDate) {

    try {

      const res = await addEmployeeAPI(addEmploye)

      if (res.status === 200) {
        toast.success("Employee Added Successfully")

        setAddEmploye({
          name: "",
          email: "",
          phone: "",
          department: "",
          role: "",
          joiningDate: ""
        })
      }

      else {
        toast.error("Something went wrong")
      }

    } catch (err) {
      console.log(err)
    }

  } else {
    toast.warning("Please fill the form")
  }
}

  return (
    <div>
    
    <div className="min-h-screen bg-gray-100 p-8 flex justify-center">

      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-3xl">

        
        <div className="flex justify-between items-center mb-6">

          <h2 className="text-2xl font-bold text-gray-800">
            Add New Employee
          </h2>

          <Link
            to="/dashboard"
            className="text-blue-600 hover:underline"
          >
            Back
          </Link>

        </div>

      
        <form className="grid grid-cols-1 md:grid-cols-2 gap-4">

          <div>
            <label className="block text-gray-600 mb-1">Name</label>
            <input  value={addEmploye.name} onChange={(e) =>
          setAddEmploye({ ...addEmploye,name: e.target.value })}
              type="text"
              placeholder="Enter name"
              className="w-full border border-gray-300 px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-gray-600 mb-1">Email</label>
            <input value={addEmploye.email} onChange={(e) =>
          setAddEmploye({ ...addEmploye,email: e.target.value })}
              type="email"
              placeholder="Enter email"
              className="w-full border border-gray-300 px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-gray-600 mb-1">Phone</label>
            <input value={addEmploye.phone} onChange={(e) =>
          setAddEmploye({ ...addEmploye,phone: e.target.value })}
              type="text"
              placeholder="Enter phone"
              className="w-full border border-gray-300 px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-gray-600 mb-1">Department</label>
            <input value={addEmploye.department} onChange={(e) =>
          setAddEmploye({ ...addEmploye,department: e.target.value })}
              type="text"
              placeholder="Enter department"
              className="w-full border border-gray-300 px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-gray-600 mb-1">Role</label>
            <input value={addEmploye.role} onChange={(e) =>
          setAddEmploye({ ...addEmploye,role: e.target.value })}
              type="text"
              placeholder="Enter role"
              className="w-full border border-gray-300 px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-gray-600 mb-1">Joining Date</label>
            <input value={addEmploye.joiningDate} onChange={(e) =>
          setAddEmploye({ ...addEmploye,joiningDate: e.target.value })}
              type="date"
              className="w-full border border-gray-300 px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>
          <div className="md:col-span-2 mt-4">

            <button onClick={(e) => handleAddEmployee(e)}
              className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
            >
              Add Employee
            </button>

          </div>

        </form>

      </div>

    </div>
    </div>
  )
}

export default AddEmployee