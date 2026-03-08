import commonAPI from "./commonAPI";
import SERVER_URL from "./Server_url";


export const registerAPI=async(reqBody)=>{
    return await commonAPI("POST",`${SERVER_URL}/register`,reqBody)
}

export const loginAPI=async(reqBody)=>{
    return await commonAPI("POST",`${SERVER_URL}/login`,reqBody)
}

export const addEmployeeAPI=async(reqBody)=>{
    return await commonAPI("POST",`${SERVER_URL}/addemploye`,reqBody)
}

export const getAllEmployeeAPI=async()=>{
    return await commonAPI("get",`${SERVER_URL}/allemploye`)
}

export const deleteEmployeeAPI = async (id)=>{
  return await commonAPI("delete",`${SERVER_URL}/delete-employee/${id}`)
}

export const updateEmployeeAPI = async (id, reqBody) => {
  return await commonAPI("PUT", `${SERVER_URL}/edit-employee/${id}`, reqBody)
}

export const getEmployeeAPI = async (id) => {
  return await commonAPI("GET", `${SERVER_URL}/employee/${id}`, "")
}



