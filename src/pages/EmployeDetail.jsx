import React, { useEffect, useState } from 'react'
import { getEmployeeAPI } from '../../services/allAPI'
import { Link, useNavigate, useParams } from 'react-router-dom'


function EmployeDetail() {
   const { id } = useParams()
   const navigate = useNavigate()

  const [employee, setEmployee] = useState({})

  const getEmployee = async () => {
    const res = await getEmployeeAPI(id)

    if (res.status === 200) {
      setEmployee(res.data)
    }
  }

  useEffect(() => {
    getEmployee()
  }, [])

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center">

      <div className="bg-white shadow-lg rounded-lg w-full max-w-2xl p-8">

        <h2 className="text-2xl font-bold text-center mb-6">
          Employee Details
        </h2>

        <div className="flex flex-col items-center mb-6">

         

          <h3 className="text-xl font-semibold">{employee.name}</h3>
          <p className="text-gray-500">{employee.role}</p>

        </div>

        <div className="grid grid-cols-2 gap-4 text-gray-700">

          <div>
            <p className="font-semibold">Name</p>
            <p>{employee.name}</p>
          </div>

          <div>
            <p className="font-semibold">Email</p>
            <p>{employee.email}</p>
          </div>

          <div>
            <p className="font-semibold">Phone</p>
            <p>{employee.phone}</p>
          </div>

          <div>
            <p className="font-semibold">Department</p>
            <p>{employee.department}</p>
          </div>

          <div>
            <p className="font-semibold">Role</p>
            <p>{employee.role}</p>
          </div>

          <div>
            <p className="font-semibold">Joining Date</p>
            <p>{employee.joiningDate}</p>
          </div>

        </div>

        <div className="flex justify-between mt-8">

          <button
            onClick={() => navigate('/dashboard')}
            className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
          >
            Back
          </button>

          <button
            onClick={() => navigate(`/edit/${employee._id}`)}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Edit Employee
          </button>

        </div>

      </div>

    </div>

  )
}

export default EmployeDetail