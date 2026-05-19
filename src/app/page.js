import {
  FaGithub,
  FaLinkedin,
  FaEnvelope
} from "react-icons/fa";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f5f7fb] text-gray-900">

      {/* Navbar */}
      <nav className="flex justify-between items-center px-8 md:px-20 py-6 bg-white/70 backdrop-blur-md sticky top-0 z-50 border-b border-gray-200">

        <h1 className="text-2xl font-bold">
          Hanif.
        </h1>

        <div className="hidden md:flex gap-8 text-gray-600">
          <a href="#about" className="hover:text-black transition">About</a>
          <a href="#skills" className="hover:text-black transition">Skills</a>
          <a href="#projects" className="hover:text-black transition">Projects</a>
          <a href="#contact" className="hover:text-black transition">Contact</a>
        </div>

      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center px-8 md:px-20 py-20">

        <div className="grid md:grid-cols-2 gap-16 items-center w-full">

          {/* Left Content */}
          <div>

            <p className="text-blue-600 font-semibold tracking-wide uppercase mb-6">
              Full Stack PHP Developer
            </p>

            <h1 className="text-5xl md:text-7xl font-bold leading-tight text-gray-900">

              Building scalable
              <span className="block">
                backend systems &
              </span>

              modern web
              <span className="block">
                applications.
              </span>

            </h1>

            <p className="mt-8 text-lg text-gray-600 leading-9 max-w-2xl">

              I'm Hanif Shaikh — a PHP Developer with 4+ years of experience
              specializing in Laravel, CodeIgniter, Yii2, REST APIs,
              server management, and scalable application development.

            </p>

            {/* Buttons */}
            <div className="mt-10 flex flex-wrap gap-5">

              <button className="px-8 py-4 bg-black text-white rounded-2xl hover:-translate-y-1 transition">

                View Projects

              </button>

              <a
                href="/Hanif_Shaikh_Resume.pdf"
                download
                className="px-8 py-4 border border-gray-300 rounded-2xl hover:bg-white transition"
              >

                Download Resume

              </a>

            </div>

            {/* Experience */}
            <div className="mt-14 flex gap-10 flex-wrap">

              <div>

                <h3 className="text-3xl font-bold text-gray-900">
                  4+
                </h3>

                <p className="text-gray-500 mt-1">
                  Years Experience
                </p>

              </div>

              <div>

                <h3 className="text-3xl font-bold text-gray-900">
                  15+
                </h3>

                <p className="text-gray-500 mt-1">
                  Projects Delivered
                </p>

              </div>

              <div>

                <h3 className="text-3xl font-bold text-gray-900">
                  10+
                </h3>

                <p className="text-gray-500 mt-1">
                  Technologies
                </p>

              </div>

            </div>

          </div>

          {/* Right Card */}
          <div className="relative">

            <div className="bg-white border border-gray-200 rounded-[32px] p-10 shadow-sm">

              <div className="flex items-center justify-between mb-10">

                <div>

                  <p className="text-gray-500 text-sm">
                    Currently Working
                  </p>

                  <h3 className="text-2xl font-bold mt-2">
                    Laravel Developer
                  </h3>

                </div>

                <div className="w-4 h-4 bg-green-500 rounded-full animate-pulse"></div>

              </div>

              <div className="space-y-6">

                <div className="bg-[#f5f7fb] rounded-2xl p-5">

                  <p className="text-gray-500 text-sm mb-2">
                    Backend Development
                  </p>

                  <h4 className="font-semibold text-lg">
                    Laravel • Yii2 • CodeIgniter
                  </h4>

                </div>

                <div className="bg-[#f5f7fb] rounded-2xl p-5">

                  <p className="text-gray-500 text-sm mb-2">
                    API & Integrations
                  </p>

                  <h4 className="font-semibold text-lg">
                    REST APIs • Payment Gateway
                  </h4>

                </div>

                <div className="bg-[#f5f7fb] rounded-2xl p-5">

                  <p className="text-gray-500 text-sm mb-2">
                    Deployment & Servers
                  </p>

                  <h4 className="font-semibold text-lg">
                    cPanel • FileZilla • Cron Jobs
                  </h4>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* About */}
      <section
        id="about"
        className="px-8 md:px-20 py-24"
      >

        <div className="bg-white rounded-3xl p-10 md:p-16 border border-gray-200">

          <h2 className="text-4xl font-bold mb-8">
            About Me
          </h2>

          <p className="text-gray-600 leading-9 text-lg">
            I specialize in backend development using Laravel,
            CodeIgniter and Yii2 frameworks. I have worked on
            admin panels, REST APIs, role & permission systems,
            payment gateway integrations and scalable business applications.

            I also have experience in deployment, server handling,
            project management and team collaboration.
          </p>

        </div>

      </section>

      {/* Skills */}
      <section
        id="skills"
        className="px-8 md:px-20 py-24"
      >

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
              className="bg-white rounded-2xl p-8 border border-gray-200 hover:-translate-y-1 transition"
            >
              <h3 className="font-semibold text-lg">
                {skill}
              </h3>
            </div>

          ))}

        </div>

      </section>

      {/* Projects */}
      <section
        id="projects"
        className="px-8 md:px-20 py-24"
      >

        <h2 className="text-4xl font-bold mb-12">
          Featured Projects
        </h2>

        <div className="grid md:grid-cols-2 gap-8">

          {[1, 2].map((project) => (

            <div
              key={project}
              className="bg-white rounded-3xl overflow-hidden border border-gray-200 hover:-translate-y-2 transition"
            >

              <div className="h-60 bg-gray-100"></div>

              <div className="p-8">

                <h3 className="text-2xl font-bold mb-4">
                  Project {project}
                </h3>

                <p className="text-gray-600 leading-7">
                  Modern admin dashboard and backend application
                  built using Laravel & MySQL.
                </p>

              </div>

            </div>

          ))}

        </div>

      </section>

      {/* Contact */}
      <section
        id="contact"
        className="px-8 md:px-20 py-24"
      >

        <div className="bg-black text-white rounded-3xl p-12 text-center">

          <h2 className="text-4xl font-bold mb-6">
            Let’s work together
          </h2>

          <p className="text-gray-300 mb-8 text-lg">
            Interested in building scalable web applications?
          </p>

          <button className="px-8 py-4 bg-white text-black rounded-2xl hover:scale-105 transition">
            Contact Me
          </button>

        </div>

      </section>

      {/* Footer */}
      <footer className="px-8 md:px-20 py-16 border-t border-gray-200 bg-white">

        <div className="flex flex-col md:flex-row justify-between gap-12">

          {/* Left */}
          <div>

            <h2 className="text-3xl font-bold text-gray-900">
              Hanif Shaikh
            </h2>

            <p className="mt-4 text-gray-600 leading-7 max-w-md">
              Full Stack PHP Developer specializing in Laravel,
              scalable backend architecture, REST APIs,
              and modern web applications.
            </p>

          </div>

          {/* Right */}
          <div>

            <h3 className="text-lg font-semibold mb-6">
              Connect
            </h3>

            <div className="flex gap-5">

              <a
                href="https://github.com/hanifshaikh11"
                target="_blank"
                className="w-12 h-12 rounded-2xl border border-gray-200 flex items-center justify-center hover:bg-black hover:text-white transition"
              >
                <FaGithub size={20} />
              </a>

              <a
                href="https://www.linkedin.com/in/hanif-shaikh-6b1739184/"
                target="_blank"
                className="w-12 h-12 rounded-2xl border border-gray-200 flex items-center justify-center hover:bg-black hover:text-white transition"
              >
                <FaLinkedin size={20} />
              </a>

              <a
                href="mailto:hanifshaikh344@gmail.com"
                className="w-12 h-12 rounded-2xl border border-gray-200 flex items-center justify-center hover:bg-black hover:text-white transition"
              >
                <FaEnvelope size={20} />
              </a>

            </div>

          </div>

        </div>

        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-gray-500 text-sm">
            © 2026 Hanif Shaikh. All rights reserved.
          </p>

          <p className="text-gray-400 text-sm">
            Built with Next.js & Tailwind CSS
          </p>

        </div>

      </footer>

    </main>


  );
}