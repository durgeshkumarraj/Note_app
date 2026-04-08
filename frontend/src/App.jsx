
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

import Home from "./components/Home";
import About from "./components/About";
import Contact from "./components/Contact";
import CreateNote from "./components/CreateNote";
import AllNotes from "./components/AllNotes";
import Footer from "./components/Footer";
import EditNote from "./pages/EditNote";
import NoteInfo from "./pages/NoteInfo";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/create" element={<CreateNote />} />
        <Route path="/notes" element={<AllNotes />} />
           <Route path="/editnote/:id" element={<EditNote />} />
           <Route path="/note-info/:id" element={<NoteInfo />} />
      </Routes>
        <Footer />
    </BrowserRouter>
  );
}

export default App;
