import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

const NoteInfo = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [note, setNote] = useState(null);

  const fetchNote = async () => {
    try {
      const res = await fetch(
        `http://localhost:5000/noteapi/note/${id}`
      );
      const data = await res.json();
      setNote(data.payload || data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchNote();
  }, []);

  if (!note) {
    return <p className="text-center mt-20">Loading...</p>;
  }

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-6">
      <div className="bg-white p-6 rounded-xl shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold text-indigo-600 mb-4">
          Note Info
        </h2>

        <p className="mb-3">
          <b>Description:</b> {note.desc}
        </p>

        <p className="mb-6">
          <b>Age:</b> {note.age}
        </p>

        <button
          onClick={() => navigate(-1)}
          className="w-full bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700"
        >
          Go Back
        </button>
      </div>
    </div>
  );
};

export default NoteInfo;
