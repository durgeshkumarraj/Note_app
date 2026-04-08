import axios from "axios";

const BASE_URL = "http://localhost:5000/noteapi";

export const getAllNotes = () => axios.get(`${BASE_URL}/note`);
export const getSingleNote = (id) => axios.get(`${BASE_URL}/note/${id}`);
export const updateNote = (id, data) => axios.put(`${BASE_URL}/note/${id}`, data);
export const deleteNote = (id) => axios.delete(`${BASE_URL}/note/${id}`);
