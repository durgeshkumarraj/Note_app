function Home() {
  return (
    <div className="pt-28 bg-gray-50 min-h-screen">
      
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-16 text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Welcome to <span className="text-blue-600">NoteApp</span>
        </h1>
        <p className="text-gray-600 text-lg mb-8">
          Create, manage, and organize your notes efficiently.
        </p>

        <div className="flex justify-center gap-6">
          <a
            href="/create"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
          >
            Create Note
          </a>
          <a
            href="/notes"
            className="border border-blue-600 text-blue-600 px-6 py-3 rounded-lg hover:bg-blue-50 transition"
          >
            View Notes
          </a>
        </div>
      </section>

      {/* Marquee Section */}
      <section className="bg-white py-16 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">

          <div className="marquee">
            <div className="marquee-content">

              {/* Card 1 */}
              <div className="p-6 shadow rounded-lg text-center min-w-[300px] bg-gray-50">
                <h3 className="text-xl font-semibold mb-2">Create Notes</h3>
                <p className="text-gray-600">
                  Add notes quickly with title and description.
                </p>
              </div>

              {/* Card 2 */}
              <div className="p-6 shadow rounded-lg text-center min-w-[300px] bg-gray-50">
                <h3 className="text-xl font-semibold mb-2">Manage Notes</h3>
                <p className="text-gray-600">
                  Edit and delete notes anytime.
                </p>
              </div>

              {/* Card 3 */}
              <div className="p-6 shadow rounded-lg text-center min-w-[300px] bg-gray-50">
                <h3 className="text-xl font-semibold mb-2">Secure Storage</h3>
                <p className="text-gray-600">
                  Your notes are safely stored in the database.
                </p>
              </div>

              {/* Duplicate for smooth scrolling */}
              <div className="p-6 shadow rounded-lg text-center min-w-[300px] bg-gray-50">
                <h3 className="text-xl font-semibold mb-2">Create Notes</h3>
                <p className="text-gray-600">
                  Add notes quickly with title and description.
                </p>
              </div>

              <div className="p-6 shadow rounded-lg text-center min-w-[300px] bg-gray-50">
                <h3 className="text-xl font-semibold mb-2">Manage Notes</h3>
                <p className="text-gray-600">
                  Edit and delete notes anytime.
                </p>
              </div>

              <div className="p-6 shadow rounded-lg text-center min-w-[300px] bg-gray-50">
                <h3 className="text-xl font-semibold mb-2">Secure Storage</h3>
                <p className="text-gray-600">
                  Your notes are safely stored in the database.
                </p>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 text-center">
        <h2 className="text-3xl font-bold mb-4">
          Start writing your notes today
        </h2>
        <a
          href="/create"
          className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition"
        >
          Get Started
        </a>
      </section>

      {/* Marquee CSS */}
      <style>
        {`
          .marquee {
            width: 100%;
            overflow: hidden;
            position: relative;
          }

          .marquee-content {
            display: flex;
            gap: 20px;
            width: max-content;
            animation: scroll 12s linear infinite;
          }

          @keyframes scroll {
            0% {
              transform: translateX(0);
            }
            100% {
              transform: translateX(-50%);
            }
          }
        `}
      </style>
    </div>
  );
}

export default Home;
