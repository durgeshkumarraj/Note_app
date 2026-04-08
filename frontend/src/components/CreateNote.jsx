// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { toast } from "react-toastify";

// function CreateNote() {
//   const navigate = useNavigate();

//   const [form, setForm] = useState({
//     title: "",
//     desc: "",
//     author: "",
//     age: ""
//   });

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!form.title || !form.desc || !form.author || !form.age) {
//       toast.error("All fields are required");
//       return;
//     }

//     try {
//       // ✅ CORRECT BACKEND URL + AGE FIX
//       const res = await fetch(
//         "http://localhost:5000/noteapi/create",
//         {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({
//             ...form,
//             age: Number(form.age) // ✅ important
//           })
//         }
//       );

//       const data = await res.json();

//       if (!res.ok) {
//         throw new Error(data.message || "Failed to create note");
//       }

//       toast.success("Note created successfully");

//       // ✅ CORRECT REDIRECT (must exist in App.jsx)
//       navigate("/notes");

//     } catch (err) {
//       toast.error(err.message);
//     }
//   };

//   return (
//     <div className="pt-28 min-h-screen bg-gray-100 px-6">
//       <div className="max-w-xl mx-auto bg-white p-6 rounded shadow">
//         <h2 className="text-2xl font-bold mb-4 text-blue-600">
//           Create Note
//         </h2>

//         <form onSubmit={handleSubmit} className="space-y-4">
//           <input
//             name="title"
//             placeholder="Title"
//             className="w-full border p-2 rounded"
//             value={form.title}
//             onChange={handleChange}
//           />

//           <textarea
//             name="desc"
//             placeholder="Description"
//             rows="4"
//             className="w-full border p-2 rounded"
//             value={form.desc}
//             onChange={handleChange}
//           />

//           <input
//             name="author"
//             placeholder="Author"
//             className="w-full border p-2 rounded"
//             value={form.author}
//             onChange={handleChange}
//           />

//           <input
//             name="age"
//             type="number"
//             placeholder="Age"
//             className="w-full border p-2 rounded"
//             value={form.age}
//             onChange={handleChange}
//           />

//           <button
//             type="submit"
//             className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
//           >
//             Save Note
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// }

// export default CreateNote;

import { useState } from "react";
import axios from "axios";

const CreateNote = () => {
  const [note, setNote] = useState({
    title: "",
    desc: "",
    author: "",
    age: "",
  });

  const handleChange = (e) => {
    setNote({ ...note, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await axios.post("http://localhost:5000/noteapi/note", note);

    alert("Note Created Successfully");

    setNote({
      title: "",
      desc: "",
      author: "",
      age: "",
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-lg shadow-md w-96 space-y-4"
      >
        <h2 className="text-xl font-bold text-center">Create Note</h2>

        <input
          type="text"
          name="title"
          placeholder="Title"
          value={note.title}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded"
          required
        />

        <textarea
          name="desc"
          placeholder="Description"
          value={note.desc}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded"
          required
        />

        <input
          type="text"
          name="author"
          placeholder="Author"
          value={note.author}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded"
          required
        />

        <input
          type="number"
          name="age"
          placeholder="Age"
          value={note.age}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded"
          required
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          Save Note
        </button>
      </form>
    </div>
  );
};

export default CreateNote;
