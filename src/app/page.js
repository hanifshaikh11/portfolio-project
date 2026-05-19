export default function Home() {
  return (
    <main className="bg-black text-white">

      {/* Navbar */}
      <nav className="flex justify-between items-center px-8 py-6 border-b border-gray-800 sticky top-0 bg-black/80 backdrop-blur-md">

        <h1 className="text-2xl font-bold">
          Hanif.
        </h1>

        <div className="flex gap-6 text-gray-300">
          <a href="#about" className="hover:text-white">About</a>
          <a href="#skills" className="hover:text-white">Skills</a>
          <a href="#projects" className="hover:text-white">Projects</a>
          <a href="#contact" className="hover:text-white">Contact</a>
        </div>

      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex flex-col items-center justify-center text-center px-6">

        <h1 className="text-5xl md:text-7xl font-bold leading-tight">
          Hi, I'm Hanif Shaikh
        </h1>

        <p className="mt-6 text-gray-400 text-lg md:text-2xl max-w-3xl">
          PHP Developer with 4+ years of experience in Laravel,
          CodeIgniter, Yii2, REST APIs & modern web technologies.
        </p>

        <div className="mt-10 flex gap-4">

          <button className="px-6 py-3 bg-blue-600 rounded-xl hover:scale-105 transition">
            View Projects
          </button>

          <button className="px-6 py-3 border border-gray-700 rounded-xl hover:bg-white hover:text-black transition">
            Contact Me
          </button>

        </div>

      </section>

      {/* About */}
      <section id="about" className="px-8 py-24 max-w-5xl mx-auto">

        <h2 className="text-4xl font-bold mb-8">
          About Me
        </h2>

        <p className="text-gray-400 text-lg leading-8">
          I'm a passionate PHP Developer with strong experience in Laravel,
          backend architecture, REST APIs, admin panels, role & permission systems,
          and scalable web applications.

          I also have experience in project management, deployment,
          and server handling.
        </p>

      </section>

      {/* Skills */}
      <section id="skills" className="px-8 py-24 bg-[#0a0a0a]">

        <div className="max-w-6xl mx-auto">

          <h2 className="text-4xl font-bold mb-12">
            Skills
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

            {[
              "PHP",
              "Laravel",
              "CodeIgniter",
              "Yii2",
              "MySQL",
              "JavaScript",
              "jQuery",
              "Tailwind CSS"
            ].map((skill) => (

              <div
                key={skill}
                className="border border-gray-800 rounded-2xl p-6 text-center hover:border-blue-500 transition"
              >
                {skill}
              </div>

            ))}

          </div>

        </div>

      </section>

      {/* Projects */}
      <section id="projects" className="px-8 py-24 max-w-6xl mx-auto">

        <h2 className="text-4xl font-bold mb-12">
          Projects
        </h2>

        <div className="grid md:grid-cols-2 gap-8">

          {[1, 2].map((project) => (

            <div
              key={project}
              className="border border-gray-800 rounded-2xl p-8 hover:border-blue-500 transition"
            >

              <h3 className="text-2xl font-bold mb-4">
                Project {project}
              </h3>

              <p className="text-gray-400">
                Modern web application built using Laravel & MySQL.
              </p>

            </div>

          ))}

        </div>

      </section>

      {/* Contact */}
      <section
        id="contact"
        className="px-8 py-24 text-center bg-[#0a0a0a]"
      >

        <h2 className="text-4xl font-bold mb-6">
          Contact Me
        </h2>

        <p className="text-gray-400 mb-8">
          Let's build something amazing together.
        </p>

        <button className="px-6 py-3 bg-blue-600 rounded-xl hover:scale-105 transition">
          Email Me
        </button>

      </section>

    </main>
  );
}