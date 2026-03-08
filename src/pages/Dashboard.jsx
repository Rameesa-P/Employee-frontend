import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { deleteEmployeeAPI, getAllEmployeeAPI } from '../../services/allAPI'


function Dashboard() {
  const [employees, setEmployees] = useState([])
  const navigate = useNavigate()
  const [search, setSearch] = useState("")


  const getEmployees = async () => {

    try {

      const res = await getAllEmployeeAPI()

      if (res.status === 200) {
        setEmployees(res.data)
      }

    } catch (err) {
      console.log(err)
    }
  }

  useEffect(() => {
    getEmployees()
  }, [])

  const handleDelete = async (id) => {

    try {

      const res = await deleteEmployeeAPI(id)

      if (res.status === 200) {
        alert("Employee Deleted")
        getEmployees()
      }

    }
    catch (err) {
      console.log(err)
    }
  }
  const handleEdit = (id) => {
    navigate(`/edit/${id}`)
  }



  const handleView = (id) => {
    navigate(`/employee/${id}`)
  }
  return (

    <div>
      <div className="min-h-screen bg-gray-100 p-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800">
            Employee Dashboard
          </h1>

          <Link to="/add"
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
            Add Employee </Link>

        </div>

        <div className="mb-6">
          <input type="text" placeholder="Search employee..." value={search} onChange={(e) => setSearch(e.target.value)}
            className="w-full md:w-1/3 border border-gray-300 px-4 py-2 rounded-lg"
          />
        </div>



        <div className="bg-white shadow-md rounded-lg overflow-hidden">

          <table className="w-full text-left">

            <thead className="bg-gray-200">

              <tr>
                <th className="p-3">Name</th>
                <th className="p-3">Department</th>
                <th className="p-3">Role</th>
                <th className="p-3">Actions</th>
              </tr>

            </thead>


            <tbody>

              {employees?.length > 0 ?

                employees
                  .filter((emp) =>
                    emp.name?.toLowerCase().includes(search.toLowerCase()) ||
                    emp.department?.toLowerCase().includes(search.toLowerCase()) ||
                    emp.role?.toLowerCase().includes(search.toLowerCase())
                  )
                  .map((emp, index) => (

                    <tr key={index} className="border-t">

                      <td className="p-3">{emp.name}</td>
                      <td className="p-3">{emp.department}</td>
                      <td className="p-3">{emp.role}</td>

                      <td className="p-3 space-x-2">

                        <button
                          onClick={() => handleView(emp._id)}
                          className="bg-green-500 text-white px-3 py-1 rounded">
                          View
                        </button>

                        <button
                          onClick={() => handleEdit(emp._id)}
                          className="bg-yellow-500 text-white px-3 py-1 rounded">
                          Edit
                        </button>

                        <button
                          onClick={() => handleDelete(emp._id)}
                          className="bg-red-500 text-white px-3 py-1 rounded">
                          Delete
                        </button>

                      </td>

                    </tr>

                  ))

                :

                <tr>
                  <td colSpan="4" className="text-center p-4">
                    No Employees Found
                  </td>
                </tr>

              }

            </tbody>


          </table>

        </div>

      </div>

    </div>
  )
}

export default Dashboard