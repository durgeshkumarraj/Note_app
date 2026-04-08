import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="w-full bg-gray-900 shadow-md">
      <div className="max-w-screen-xl mx-auto flex justify-between items-center px-10 py-4">

        <h1 className="text-white text-2xl font-bold">NoteApp</h1>

        <ul className="flex gap-8 text-white text-lg font-medium">
          <li><Link to="/" className="hover:text-gray-200">Home</Link></li>
          <li><Link to="/about" className="hover:text-gray-200">About</Link></li>
          <li><Link to="/contact" className="hover:text-gray-200">Contact</Link></li>
          <li><Link to="/create" className="hover:text-gray-200">Create Note</Link></li>
          <li><Link to="/notes" className="hover:text-gray-200">All Notes</Link></li>
        </ul>

      </div>
    </nav>
  );
}

export default Navbar;
