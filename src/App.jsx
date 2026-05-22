import './App.css'

function App() {
  const projects = [
    {
      title: "Brand Identity Design",
      image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=1200&auto=format&fit=crop",
      desc: "Modern logo and complete brand identity systems designed for businesses and startups.",
    },
    {
      title: "Social Media Posters",
      image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1200&auto=format&fit=crop",
      desc: "Eye-catching Instagram and Facebook posts with modern typography and visual hierarchy.",
    },
    {
      title: "UI / Graphic Concepts",
      image: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?q=80&w=1200&auto=format&fit=crop",
      desc: "Clean and modern UI mockups and creative graphic design concepts using Adobe tools.",
    },
  ];

  const skills = [
    "Adobe Photoshop",
    "Adobe Illustrator",
    "Canva",
    "Logo Design",
    "Brand Identity",
    "Poster Design",
    "Typography",
    "UI Concepts",
  ];

  return (
    <div className="bg-[#0B0F1A] text-white min-h-screen font-sans">
      {/* Navbar */}
      <nav className="bg-[#111827] text-white px-6 md:px-16 py-5 sticky top-0 z-50 shadow-lg border-b border-white/10">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <h1 className="text-2xl font-black tracking-wide">
            Aoun Ashraf
          </h1>

          <div className="hidden md:flex items-center gap-8 font-medium text-sm">
            <a href="#" className="hover:text-purple-400 duration-300">Home</a>
            <a href="#about" className="hover:text-purple-400 duration-300">About</a>
            <a href="#project" className="hover:text-purple-400 duration-300">Projects</a>
            <a href="#service" className="hover:text-purple-400 duration-300">Services</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-[#0B0F1A] px-6 md:px-16 py-16 md:py-24">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="uppercase tracking-[5px] text-sm mb-4 text-purple-300">
              Graphic Designer
            </p>

            <h1 className="text-5xl md:text-7xl font-black leading-tight mb-6">
              Aoun Ashraf
            </h1>

            <p className="text-lg md:text-xl text-gray-300 leading-relaxed max-w-xl">
              Creative graphic designer crafting modern visuals, brand identities,
              and digital experiences using Adobe Photoshop, Illustrator, and Canva.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">
              <button className="bg-purple-600 text-white px-6 py-3 rounded-2xl font-semibold shadow-lg hover:scale-105 duration-300">
                Hire Me
              </button>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="bg-white/5 border border-white/10 rounded-[35px] p-6 w-[320px] md:w-95">
              <div className="bg-[#111827]  rounded-[28px] h-105 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-33 h-33 flex items-center justify-center rounded-full bg-purple-500 mx-auto mb-5">
                    <img className='w-32 h-32  rounded-full' src='/WhatsApp Image 2026-05-23 at 9.24.56 AM.jpeg'/>
                  </div>
                  <h3 className="text-2xl font-bold">Aoun Ashraf</h3>
                  <p className="text-gray-400 mt-2">Graphic Designer</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id='about' className="px-6 md:px-16 py-16 bg-[#0F172A]">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-4xl font-black mb-6 text-purple-400">About Me</h2>

            <p className="text-gray-300 leading-8 text-lg">
              I am a passionate graphic designer focused on creating modern,
              clean, and impactful visual designs for brands and businesses.
            </p>

            <div className="mt-8 p-6 border border-white/10 rounded-3xl bg-white/5">
              <p className="text-purple-300 italic text-lg">
                “Design is not just what it looks like and feels like. Design is how it works.”
              </p>
            </div>

            <div className="grid grid-cols-2 gap-5 mt-10">
              <div className="bg-white/5 p-6 rounded-3xl border border-white/10">
                <h3 className="text-3xl font-black text-purple-400">1.5+</h3>
                <p className="text-gray-400 mt-2">Years Experience</p>
              </div>

              <div className="bg-white/5 p-6 rounded-3xl border border-white/10">
                <h3 className="text-3xl font-black text-purple-400">40+</h3>
                <p className="text-gray-400 mt-2">Projects Completed</p>
              </div>
            </div>
          </div>

          <div className="bg-white/5 rounded-[35px] p-8 border border-white/10">
            <h3 className="text-3xl font-black mb-8 text-white">Skills & Tools</h3>

            <div className="flex flex-wrap gap-4">
              {skills.map((skill, index) => (
                <div key={index} className="bg-purple-500/20 text-purple-300 px-5 py-3 rounded-2xl">
                  {skill}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id='project' className="px-6 md:px-16 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-black text-purple-400 mb-4">Featured Work</h2>
            <p className="text-gray-400">Creative design projects crafted with passion.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div key={index} className="bg-white/5 border border-white/10 rounded-[30px] overflow-hidden hover:-translate-y-2 duration-300">
                <div className="h-52 overflow-hidden">
                  <img className="w-full h-full object-cover" src={project.image} />
                </div>
                <div className="p-7">
                  <h3 className="text-2xl font-bold mb-4">{project.title}</h3>
                  <p className="text-gray-400">{project.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id='service' className="px-6 md:px-16 py-16 bg-[#0F172A]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-black text-center text-purple-400 mb-12">Services</h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white/5 p-8 rounded-[30px] border border-white/10">
              <h3 className="text-xl font-bold mb-3">Logo Design</h3>
              <p className="text-gray-400">Unique and memorable brand logos.</p>
            </div>

            <div className="bg-white/5 p-8 rounded-[30px] border border-white/10">
              <h3 className="text-xl font-bold mb-3">Poster Design</h3>
              <p className="text-gray-400">Creative posters for social media and marketing.</p>
            </div>

            <div className="bg-white/5 p-8 rounded-[30px] border border-white/10">
              <h3 className="text-xl font-bold mb-3">Brand Identity</h3>
              <p className="text-gray-400">Complete visual identity systems for businesses.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="px-6 md:px-16 py-16 bg-[#0B0F1A] text-white text-center">
        <h2 className="text-4xl font-black mb-6">Let’s Work Together</h2>
        <p className="text-gray-400 mb-10">Available for freelance graphic design projects.</p>

        <div className="flex flex-wrap justify-center gap-4">
          <a className="bg-purple-600 cursor-pointer px-6 py-3 rounded-2xl">Fiverr</a>
          <a className="bg-purple-600 cursor-pointer px-6 py-3 rounded-2xl">Instagram</a>
          <a className="bg-purple-600 px-6 py-3 rounded-2xl cursor-pointer">LinkedIn</a>
          <a className="bg-purple-600 px-6 py-3 rounded-2xl cursor-pointer">Facebook</a>
        </div>
      </section>
    </div>
  );
}

export default App;