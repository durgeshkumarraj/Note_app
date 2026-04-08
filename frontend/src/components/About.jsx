function About() {
  return (
    <div className="pt-28 min-h-screen bg-gray-50">
      
      {/* ===== HERO SECTION ===== */}
      <section className="max-w-7xl mx-auto px-6 py-12 text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          About <span className="text-blue-600">NoteApp</span>
        </h1>
        <p className="text-gray-600 text-lg max-w-3xl mx-auto">
          NoteApp is a simple and powerful CRUD-based application that helps you
          create, manage, and organize notes efficiently.
        </p>
      </section>

      {/* ===== 3 INTERACTIVE CONTAINERS ===== */}
      <section className="max-w-7xl mx-auto px-6 py-12 grid gap-8 md:grid-cols-3">
        
        {/* Card 1 */}
        <div className="bg-white p-6 rounded-xl shadow hover:shadow-xl transition duration-300 hover:-translate-y-1">
          <h2 className="text-xl font-semibold mb-3 text-blue-600">
            Create Notes
          </h2>
          <p className="text-gray-600">
            Easily create notes with a title, description, author, and age.
            Your ideas are stored securely in the database.
          </p>
        </div>

        {/* Card 2 */}
        <div className="bg-white p-6 rounded-xl shadow hover:shadow-xl transition duration-300 hover:-translate-y-1">
          <h2 className="text-xl font-semibold mb-3 text-blue-600">
            Manage Notes
          </h2>
          <p className="text-gray-600">
            View all your saved notes in one place. Edit them anytime or delete
            notes that are no longer needed.
          </p>
        </div>

        {/* Card 3 */}
        <div className="bg-white p-6 rounded-xl shadow hover:shadow-xl transition duration-300 hover:-translate-y-1">
          <h2 className="text-xl font-semibold mb-3 text-blue-600">
            Modern Stack
          </h2>
          <p className="text-gray-600">
            Built using React, Tailwind CSS, Node.js, Express, and MongoDB for
            speed, scalability, and performance.
          </p>
        </div>

      </section>

      {/* ===== CRUD OPERATION SECTION ===== */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-10">
            CRUD Operations in NoteApp
          </h2>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            
            <div className="border rounded-lg p-5 hover:bg-gray-50 transition">
              <h3 className="text-lg font-semibold text-green-600 mb-2">
                CREATE
              </h3>
              <p className="text-gray-600">
                Add new notes by filling in the note details using the Create
                Note form.
              </p>
            </div>

            <div className="border rounded-lg p-5 hover:bg-gray-50 transition">
              <h3 className="text-lg font-semibold text-blue-600 mb-2">
                READ
              </h3>
              <p className="text-gray-600">
                View all saved notes displayed in card format on the All Notes
                page.
              </p>
            </div>

            <div className="border rounded-lg p-5 hover:bg-gray-50 transition">
              <h3 className="text-lg font-semibold text-yellow-600 mb-2">
                UPDATE
              </h3>
              <p className="text-gray-600">
                Edit existing notes and update their information anytime.
              </p>
            </div>

            <div className="border rounded-lg p-5 hover:bg-gray-50 transition">
              <h3 className="text-lg font-semibold text-red-600 mb-2">
                DELETE
              </h3>
              <p className="text-gray-600">
                Remove notes permanently when they are no longer needed.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* ===== TECHNOLOGIES ===== */}
      <section className="py-14">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-2xl font-semibold mb-6">
            Technologies Used
          </h2>

          <div className="flex flex-wrap justify-center gap-4">
            {["React", "Tailwind CSS", "Node.js", "Express", "MongoDB"].map(
              (tech) => (
                <span
                  key={tech}
                  className="bg-blue-100 text-blue-600 px-4 py-2 rounded-full hover:bg-blue-200 transition"
                >
                  {tech}
                </span>
              )
            )}
          </div>
        </div>
      </section>

    </div>
  );
}

export default About;
