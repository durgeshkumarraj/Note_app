import { useEffect, useState } from "react";
import { getAllNotes, deleteNote } from "../api/noteApi";
import { Link } from "react-router-dom";

const AllNotes = () => {
  const [notes, setNotes] = useState([]);

  const fetchNotes = async () => {
    const res = await getAllNotes();
    setNotes(res.data.payload);
  };

  const handleDelete = async (id) => {
    if (confirm("Are you sure you want to delete this note?")) {
      await deleteNote(id);
      fetchNotes();
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-8">
        All Notes
      </h1>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {notes.map((note) => (
          <div
            key={note._id}
            className="bg-white rounded-xl shadow-md p-5 hover:shadow-lg transition"
          >
            {/* TITLE */}
            <h2 className="text-xl font-semibold text-indigo-600">
              {note.title}
            </h2>

            {/* ACTION BUTTONS */}
            <div className="flex justify-between items-center mt-5">
              
              {/* INFO → NEW PAGE */}
              <Link
                to={`/note-info/${note._id}`}
                className="px-4 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
              >
                Info
              </Link>

              {/* EDIT */}
              <Link
                to={`/editnote/${note._id}`}
                className="px-4 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600"
              >
                Edit
              </Link>

              {/* DELETE */}
              <button
                onClick={() => handleDelete(note._id)}
                className="px-4 py-1 bg-red-600 text-white rounded hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AllNotes;
