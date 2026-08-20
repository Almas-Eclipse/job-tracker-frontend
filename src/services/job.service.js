import axios from "axios";

const API_URL = `${import.meta.env.VITE_API_URL}/api/jobs`;

//  from localStorage
const getToken = () => localStorage.getItem("token");

//  set auth header
const authHeader = () => ({
  headers: { Authorization: `Bearer ${getToken()}` }
});


const getAllJobs = () => axios.get(API_URL, authHeader());


const getJob = (id) => axios.get(`${API_URL}/${id}`, authHeader());


const createJob = (jobData) => axios.post(API_URL, jobData, authHeader());


const updateJob = (id, jobData) => axios.put(`${API_URL}/${id}`, jobData, authHeader());


const deleteJob = (id) => axios.delete(`${API_URL}/${id}`, authHeader());

const jobService = { getAllJobs, getJob, createJob, updateJob, deleteJob };
export default jobService;
