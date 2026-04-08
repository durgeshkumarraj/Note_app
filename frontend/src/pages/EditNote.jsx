import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getSingleNote, updateNote } from "../api/noteApi";

const EditNote = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [note, setNote] = useState({
    title: "",
    desc: "",
    author: "",
    age: "",
  });

  useEffect(() => {
    const fetchNote = async () => {
      const res = await getSingleNote(id);
      setNote(res.data.payload);
    };
    fetchNote();
  }, [id]);

  const handleChange = (e) => {
    setNote({ ...note, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await updateNote(id, note);
    navigate("/allnotes");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-lg shadow-md w-96 space-y-4"
      >
        <h2 className="text-xl font-bold text-center">Edit Note</h2>

        <input
          type="text"
          name="title"
          value={note.title}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded"
          required
        />

        <textarea
          name="desc"
          value={note.desc}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded"
          required
        />

        <input
          type="text"
          name="author"
          value={note.author}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded"
          required
        />

        <input
          type="number"
          name="age"
          value={note.age}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded"
          required
        />

        <button
          type="submit"
          className="w-full bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700"
        >
          Update Note
        </button>
      </form>
    </div>
  );
};

export default EditNote;
