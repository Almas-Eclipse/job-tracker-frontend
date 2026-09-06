import axios from "axios";

const API_URL = `${import.meta.env.VITE_API_URL}/api/jobs`;

const getToken = () => localStorage.getItem("token");

const authHeader = () => ({
  headers: { Authorization: `Bearer ${getToken()}` }
});

const getNotes = (jobId) => axios.get(`${API_URL}/${jobId}/notes`, authHeader());

const addNote = (jobId, content) =>
  axios.post(`${API_URL}/${jobId}/notes`, { content }, authHeader());

const deleteNote = (noteId) =>
  axios.delete(`${API_URL}/notes/${noteId}`, authHeader());

const noteService = { getNotes, addNote, deleteNote };
export default noteService;
