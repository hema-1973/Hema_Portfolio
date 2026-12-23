
import { motion } from 'framer-motion'
import {
  Github,
  Linkedin,
  Mail,
  ArrowDown,
  Code2,
  BrainCircuit,
  Phone,
  MapPin
} from 'lucide-react'

export default function App() {
  return (
    <main className="min-h-screen bg-[#080810] text-white overflow-hidden">

      {/* NAVBAR */}
      <nav className="max-w-7xl mx-auto px-8 py-7 flex justify-between items-center border-b border-white/10">
        <a href="#home" className="text-2xl font-bold tracking-tight">
          HEMA<span className="text-violet-400">.DEV</span>
        </a>

        <div className="hidden xl:flex gap-5 text-xs text-gray-400">
          <a href="#home" className="hover:text-violet-400 transition">Home</a>
          <a href="#about" className="hover:text-violet-400 transition">About</a>
          <a href="#education" className="hover:text-violet-400 transition">Education</a>
          <a href="#skills" className="hover:text-violet-400 transition">Skills</a>
          <a href="#projects" className="hover:text-violet-400 transition">Projects</a>
          <a href="#internship" className="hover:text-violet-400 transition">Internship</a>
          <a href="#certifications" className="hover:text-violet-400 transition">Certificates</a>
          <a href="#achievements" className="hover:text-violet-400 transition">Achievements</a>
          <a href="#contact" className="hover:text-violet-400 transition">Contact</a>
        </div>

        <a href="#contact" className="border border-violet-400/50 px-5 py-2 rounded-full text-sm hover:bg-violet-500 transition">
          Let's Talk ↗
        </a>
      </nav>

      {/* HERO SECTION */}
      <section id="home" className="relative max-w-7xl mx-auto min-h-[750px] px-8 py-20 grid md:grid-cols-3 items-center gap-12">

        <div className="absolute w-96 h-96 bg-violet-600/20 blur-[130px] rounded-full top-20 left-1/3 pointer-events-none" />

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10"
        >
          <p className="text-violet-400 text-xs tracking-[3px] mb-8">
            ✦ MOTIVATED & AMBITIOUS
          </p>

          <p className="text-gray-400 text-xl">Hello, I'm</p>

          <h1 className="text-6xl md:text-7xl font-bold tracking-tight mt-3">
            HEMA <span className="text-violet-400">R.</span>
          </h1>

          <div className="mt-6 max-w-md space-y-4">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold leading-snug">
                Motivated Second-Year
                <span className="block text-violet-400">
                  Computer Science Student.
                </span>
              </h2>
            </div>

            <p className="text-gray-400 text-sm leading-7">
              Pursuing B.E. Computer Science and Engineering at
              <span className="text-violet-300 font-medium">
                {" "}Kamaraj College of Engineering and Technology.
              </span>
            </p>

            <p className="text-gray-400 text-sm leading-7">
              Passionate about Software Development, Artificial Intelligence
              and building innovative solutions.
            </p>

            <p className="text-gray-400 text-sm leading-7">
              Transforming creative ideas into meaningful digital experiences
              through technology and AI.
            </p>
          </div>

          <div className="flex flex-wrap gap-4 mt-9">
            <a href="#projects" className="bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3 rounded-lg text-sm font-semibold hover:opacity-80">
              Explore My Work ↗
            </a>

            <a href="#contact" className="border border-white/20 px-6 py-3 rounded-lg text-sm hover:border-violet-400">
              Contact Me
            </a>
          </div>

          <div className="flex gap-5 mt-10 text-gray-400">
            <a href="https://www.linkedin.com/in/hema-r-230533415/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <Linkedin />
            </a>
            <a href="https://github.com/hema-1973" target="_blank" rel="noreferrer" aria-label="GitHub">
              <Github />
            </a>
            <a href="mailto:hemarvnr@gmail.com" aria-label="Email">
              <Mail />
            </a>
          </div>
        </motion.div>

        {/* CENTRE PROFILE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative flex justify-center items-center h-[430px]"
        >
          <div className="absolute w-80 h-80 border border-violet-400/30 rounded-full" />
          <div className="absolute w-96 h-96 border border-blue-400/20 rounded-full" />

          <div className="relative w-64 h-80 rounded-t-full rounded-b-2xl border border-violet-400/50 bg-gradient-to-br from-violet-900 via-slate-900 to-blue-950 flex flex-col items-center justify-center shadow-[0_0_80px_rgba(139,92,246,0.25)]">
            <img
              src="/hema.jpeg"
              alt="Hema R"
              className="w-full h-full object-cover object-top rounded-t-full rounded-b-2xl"
            />
          </div>

          <div className="absolute top-12 -right-2 bg-slate-900 border border-white/10 rounded-xl p-4 text-sm text-violet-300">
            ✦ Creative Mind
          </div>

          <div className="absolute bottom-12 -left-3 bg-slate-900 border border-white/10 rounded-xl p-4 text-sm text-violet-300">
            <Code2 className="inline mr-2" size={17} />
            Building with Code
          </div>
        </motion.div>

        {/* RIGHT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10"
        >
          <p className="text-violet-400 text-xs tracking-[3px]">
            MY INTRODUCTION
          </p>

          <h2 className="text-4xl md:text-5xl font-bold leading-tight mt-7">
            Aspiring
            <span className="block text-violet-400">Software</span>
            Engineer
            <span className="block text-gray-500 text-2xl my-2">&</span>
            <span className="block text-violet-400">AI Enthusiast</span>
          </h2>

          <p className="text-gray-400 leading-7 mt-7 text-sm">
            Exploring software engineering, artificial intelligence
            and innovative problem-solving.
          </p>

          <div className="flex flex-wrap gap-3 mt-7">
            <span className="border border-violet-400/30 rounded-full px-4 py-2 text-xs text-violet-300">
              <Code2 className="inline mr-2" size={14} />
              Development
            </span>

            <span className="border border-violet-400/30 rounded-full px-4 py-2 text-xs text-violet-300">
              <BrainCircuit className="inline mr-2" size={14} />
              AI & ML
            </span>
          </div>
        </motion.div>

        <a href="#about" className="absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-3 text-gray-500 text-xs tracking-widest">
          SCROLL TO EXPLORE <ArrowDown size={15} />
        </a>
      </section>

      {/* ABOUT */}
      <section id="about" className="border-t border-white/10 py-24 px-8">
        <div className="max-w-5xl mx-auto">
          <p className="text-violet-400 text-xs tracking-[3px]">01 / ABOUT ME</p>

          <h2 className="text-4xl md:text-5xl font-bold mt-5">
            Curious. Creative.
            <span className="text-violet-400"> Driven.</span>
          </h2>

          <p className="text-gray-400 leading-8 mt-8 text-lg">
            Hello! I'm <span className="text-white font-semibold">Hema R</span>,
            an aspiring Software Engineer and AI enthusiast with a passion
            for technology, innovation and continuous learning.
          </p>

          <p className="text-gray-400 leading-8 mt-5">
            I'm currently pursuing my B.E. in Computer Science and Engineering
            at Kamaraj College of Engineering and Technology (KCET).
            My interests include software development, Artificial Intelligence,
            Machine Learning and problem-solving.
          </p>

          <p className="text-gray-400 leading-8 mt-5">
            I enjoy exploring new technologies and transforming ideas into
            practical digital solutions. Through hands-on projects, I'm
            continuously developing my programming knowledge and technical skills.
          </p>

          <p className="text-gray-400 leading-8 mt-5">
            My goal is to become a skilled Software Engineer, contribute to
            innovative solutions and build a successful career in a reputed
            multinational company.
          </p>

          <p className="text-violet-300 font-medium mt-8 text-lg">
            "Learning continuously, building fearlessly and turning ideas into impact."
          </p>
        </div>
      </section>

      {/* EDUCATION */}
      <section id="education" className="border-t border-white/10 py-24 px-8">
        <div className="max-w-5xl mx-auto">
          <p className="text-violet-400 text-xs tracking-[3px]">02 / EDUCATION</p>

          <h2 className="text-4xl md:text-5xl font-bold mt-5">
            My Academic
            <span className="text-violet-400"> Journey.</span>
          </h2>

          <div className="grid md:grid-cols-3 gap-6 mt-14">
            <div className="border border-white/10 bg-white/[0.03] rounded-2xl p-7 hover:border-violet-400/50 transition">
              <p className="text-violet-400 text-sm">2022 – 2023</p>
              <h3 className="text-2xl font-bold mt-5">SSLC</h3>
              <p className="text-gray-400 mt-3">Kshatriya Girls Higher Secondary School</p>
              <p className="text-3xl font-bold text-white mt-7">94%</p>
              <p className="text-gray-500 text-sm mt-1">Percentage</p>
            </div>

            <div className="border border-white/10 bg-white/[0.03] rounded-2xl p-7 hover:border-violet-400/50 transition">
              <p className="text-violet-400 text-sm">2024 – 2025</p>
              <h3 className="text-2xl font-bold mt-5">HSC</h3>
              <p className="text-gray-400 mt-3">Kshatriya Girls Higher Secondary School</p>
              <p className="text-3xl font-bold text-white mt-7">87.5%</p>
              <p className="text-gray-500 text-sm mt-1">Percentage</p>
            </div>

            <div className="border border-violet-400/30 bg-violet-500/[0.05] rounded-2xl p-7 hover:border-violet-400 transition">
              <p className="text-violet-400 text-sm">2025 – Present</p>
              <h3 className="text-2xl font-bold mt-5">B.E. CSE</h3>
              <p className="text-gray-400 mt-3">Kamaraj College of Engineering and Technology</p>
              <p className="text-violet-300 text-lg font-semibold mt-7">Undergraduate</p>
              <p className="text-gray-500 text-sm mt-1">Computer Science and Engineering</p>
            </div>
          </div>
        </div>
      </section>

      {/* TECHNICAL SKILLS */}
      <section id="skills" className="border-t border-white/10 py-24 px-8">
        <div className="max-w-5xl mx-auto">
          <p className="text-violet-400 text-xs tracking-[3px]">03 / TECHNICAL SKILLS</p>

          <h2 className="text-4xl md:text-5xl font-bold mt-5">
            Skills &
            <span className="text-violet-400"> Technologies.</span>
          </h2>

          <p className="text-gray-400 mt-5">
            Technologies I have learned and practised.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mt-12">
            {[
              "Python",
              "Java",
              "C Programming",
              "HTML",
              "CSS",
              "JavaScript",
              "Data Structures & Algorithms",
              "AI / Machine Learning"
            ].map((skill, index) => (
              <motion.div
                key={skill}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="border border-white/10 bg-white/[0.03] rounded-xl p-6 text-center hover:border-violet-400/60 hover:bg-violet-500/10 transition"
              >
                <Code2 className="mx-auto text-violet-400 mb-4" size={25} />
                <p className="text-gray-200 text-sm font-medium">{skill}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="border-t border-white/10 py-24 px-8">
        <div className="max-w-6xl mx-auto">
          <p className="text-violet-400 text-xs tracking-[3px]">04 / FEATURED PROJECTS</p>

          <h2 className="text-4xl md:text-5xl font-bold mt-5">
            Ideas into
            <span className="text-violet-400"> Reality.</span>
          </h2>

          <p className="text-gray-400 mt-5">
            A collection of projects built through learning, creativity and code.
          </p>

          <div className="grid md:grid-cols-2 gap-7 mt-14">

            <div className="border border-white/10 bg-white/[0.03] rounded-2xl p-8 hover:border-violet-400/50 transition">
              <p className="text-violet-400 text-xs tracking-widest">01 / WEB DEVELOPMENT</p>
              <h3 className="text-2xl font-bold mt-5">Digital Time Capsule</h3>
              <p className="text-gray-400 leading-7 mt-4">
                A website project to preserve digital memories for the future.
              </p>
              <div className="flex flex-wrap gap-4 mt-7">
                <a href="https://digitaltimecapsulewebsite.vercel.app/" target="_blank" rel="noreferrer" className="bg-violet-600 px-5 py-2 rounded-lg text-sm">
                  Live Demo ↗
                </a>
                <a href="https://github.com/hema-1973/Digital_Time_Capsule_Website-" target="_blank" rel="noreferrer" className="border border-white/20 px-5 py-2 rounded-lg text-sm">
                  <Github className="inline mr-2" size={15}/> GitHub
                </a>
              </div>
            </div>

            <div className="border border-white/10 bg-white/[0.03] rounded-2xl p-8 hover:border-violet-400/50 transition">
              <p className="text-violet-400 text-xs tracking-widest">02 / CHATBOT</p>
              <h3 className="text-2xl font-bold mt-5">Chatbot</h3>
              <p className="text-gray-400 leading-7 mt-4">
                An interactive chatbot application.
              </p>
              <div className="flex flex-wrap gap-4 mt-7">
                <a href="https://chatbot-2-ebv9.onrender.com/" target="_blank" rel="noreferrer" className="bg-violet-600 px-5 py-2 rounded-lg text-sm">
                  Live Demo ↗
                </a>
                <a href="https://github.com/hema-1973/Chatbot" target="_blank" rel="noreferrer" className="border border-white/20 px-5 py-2 rounded-lg text-sm">
                  <Github className="inline mr-2" size={15}/> GitHub
                </a>
              </div>
            </div>

            <div className="border border-white/10 bg-white/[0.03] rounded-2xl p-8 hover:border-violet-400/50 transition">
              <p className="text-violet-400 text-xs tracking-widest">03 / PYTHON PROJECT</p>
              <h3 className="text-2xl font-bold mt-5">JSONGuard AI</h3>
              <p className="text-gray-400 leading-7 mt-4">
                A JSON validation and automatic repair application.
              </p>
              <div className="flex flex-wrap gap-4 mt-7">
                <a href="https://interncircle-internship-project.onrender.com/" target="_blank" rel="noreferrer" className="bg-violet-600 px-5 py-2 rounded-lg text-sm">
                  Live Demo ↗
                </a>
                <a href="https://github.com/hema-1973/UpstartInterns_Internship_Project" target="_blank" rel="noreferrer" className="border border-white/20 px-5 py-2 rounded-lg text-sm">
                  <Github className="inline mr-2" size={15}/> GitHub
                </a>
              </div>
            </div>

            <div className="border border-white/10 bg-white/[0.03] rounded-2xl p-8 hover:border-violet-400/50 transition">
              <p className="text-violet-400 text-xs tracking-widest">04 / WEB PROJECT</p>
              <h3 className="text-2xl font-bold mt-5">IdeaSpark</h3>
              <p className="text-gray-400 leading-7 mt-4">
                An independently developed website project.
              </p>
              <div className="flex flex-wrap gap-4 mt-7">
                <a href="https://ideasparkwebsite1.vercel.app/" target="_blank" rel="noreferrer" className="bg-violet-600 px-5 py-2 rounded-lg text-sm">
                  Live Demo ↗
                </a>
                <a href="https://github.com/hema-1973/IdeaSpark_Website1" target="_blank" rel="noreferrer" className="border border-white/20 px-5 py-2 rounded-lg text-sm">
                  <Github className="inline mr-2" size={15}/> GitHub
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* INTERNSHIP EXPERIENCE */}
      <section id="internship" className="border-t border-white/10 py-24 px-8">
        <div className="max-w-5xl mx-auto">
          <p className="text-violet-400 text-xs tracking-[3px]">
            05 / INTERNSHIP EXPERIENCE
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mt-5">
            Professional
            <span className="text-violet-400"> Experience.</span>
          </h2>

          <div className="mt-14 border border-violet-400/30 bg-white/[0.03] rounded-2xl p-8 md:p-10 hover:border-violet-400/70 transition">
            <div className="flex flex-wrap justify-between items-center gap-4">
              <span className="text-violet-300 text-xs tracking-widest border border-violet-400/30 px-4 py-2 rounded-full">
                INTERNSHIP
              </span>

              <span className="text-gray-400 text-sm">
                5 Dec 2026 – 20 Dec 2026
              </span>
            </div>

            <h3 className="text-2xl md:text-3xl font-bold mt-8">
              Full-Stack AI Product Development
            </h3>

            <h4 className="text-violet-400 text-lg font-semibold mt-3">
              Reccsar Private Limited
            </h4>

            <p className="text-gray-400 mt-5 leading-7">
              Madurai, Tamil Nadu – 625014
            </p>

            <div className="border-t border-white/10 mt-8 pt-6">
              <p className="text-gray-300 leading-8">
                Completed an internship focused on Full-Stack AI Product
                Development, gaining practical exposure to software
                development and project-based learning.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section id="certifications" className="border-t border-white/10 py-24 px-8">
        <div className="max-w-6xl mx-auto">
          <p className="text-violet-400 text-xs tracking-[3px]">
            06 / CERTIFICATIONS
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mt-5">
            My
            <span className="text-violet-400"> Certifications.</span>
          </h2>

          <p className="text-gray-400 mt-5 max-w-2xl leading-7">
            Professional courses and certifications that reflect my
            continuous learning and technical development.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-14">

            {/* NPTEL CERTIFICATIONS */}
            <div className="border border-violet-400/30 bg-white/[0.03] rounded-2xl p-7 hover:border-violet-400 transition">
              <div className="text-violet-400 text-3xl mb-5">✦</div>
              <h3 className="text-xl font-bold">NPTEL Certifications</h3>
              <p className="text-gray-400 text-sm mt-3">3 Certifications</p>

              <ul className="text-gray-300 text-sm mt-6 space-y-4">
                <li className="flex items-center gap-2">
                  <span>• Digital Circuits – Elite</span>
                  <span className="text-xl">🏅</span>
                </li>

                <li className="flex items-center gap-2">
                  <span>• Programming in Java – Elite + Gold</span>
                  <span className="text-xl">🥇</span>
                </li>

                <li className="flex items-center gap-2">
                  <span>• The Joy of Computing using Python – Elite</span>
                  <span className="text-xl">🏅</span>
                </li>
              </ul>
            </div>

            {/* TECHNICAL CERTIFICATIONS */}
            <div className="border border-violet-400/30 bg-white/[0.03] rounded-2xl p-7 hover:border-violet-400 transition">
              <div className="text-blue-400 text-3xl mb-5">⌘</div>
              <h3 className="text-xl font-bold">Technical Certifications</h3>
              <p className="text-gray-400 text-sm mt-3">7 Certifications</p>
              <ul className="text-gray-300 text-sm mt-6 space-y-3">
                <li>• Honours Diploma in Computer Application (HDCA)</li>
                <li>• Python Essentials 1 – Cisco</li>
                <li>• Data Structures and Algorithms using Java</li>
                <li>• Java Foundation Certification</li>
                <li>• Java Programming Fundamentals</li>
                <li>• Programming using Java</li>
                <li>• MongoDB Certification</li>
              </ul>
            </div>

            {/* TYPEWRITING CERTIFICATIONS */}
            <div className="border border-violet-400/30 bg-white/[0.03] rounded-2xl p-7 hover:border-violet-400 transition">
              <div className="text-purple-400 text-3xl mb-5">⌨</div>
              <h3 className="text-xl font-bold">Typewriting Certifications</h3>
              <p className="text-gray-400 text-sm mt-3">4 Certifications</p>
              <ul className="text-gray-300 text-sm mt-6 space-y-3">
                <li>• English Junior – First Class with Distinction</li>
                <li>• English Senior – First Class with Distinction</li>
                <li>• Tamil Junior – First Class with Distinction</li>
                <li>• Tamil Senior – Second Class</li>
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* ACHIEVEMENTS */}
      <section id="achievements" className="border-t border-white/10 py-24 px-8">
        <div className="max-w-6xl mx-auto">
          <p className="text-violet-400 text-xs tracking-[3px]">
            07 / ACHIEVEMENTS
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mt-5">
            Academic
            <span className="text-violet-400"> Achievements.</span>
          </h2>

          <p className="text-gray-400 mt-5 max-w-2xl leading-7">
            Celebrating academic milestones, dedication and continuous
            commitment to learning.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mt-14">

            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="border border-yellow-400/20 bg-white/[0.03] rounded-2xl p-7 hover:border-yellow-400/60 transition"
            >
              <div className="text-4xl mb-6">🏆</div>
              <p className="text-yellow-300 text-xs tracking-widest">
                CERTIFICATE OF APPRECIATION
              </p>
              <h3 className="text-xl font-bold mt-5">Achievers Day</h3>
              <p className="text-gray-400 text-sm leading-7 mt-4">
                Recognized for academic accomplishments during the
                academic year 2025–2026.
              </p>
              <div className="border-t border-white/10 mt-7 pt-5">
                <p className="text-yellow-300 text-sm font-medium">
                  Academic Recognition
                </p>
                <p className="text-gray-500 text-xs mt-2">
                  Kamaraj College of Engineering and Technology
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="border border-yellow-400/20 bg-white/[0.03] rounded-2xl p-7 hover:border-yellow-400/60 transition"
            >
              <div className="text-4xl mb-6">🥇</div>
              <p className="text-yellow-300 text-xs tracking-widest">
                ACADEMIC TOPPER
              </p>
              <h3 className="text-xl font-bold mt-5">
                First Year – First Semester
              </h3>
              <p className="text-gray-400 text-sm leading-7 mt-4">
                Recognized as an Academic Topper in the Odd Semester
                of the academic year 2025–2026.
              </p>
              <div className="border-t border-white/10 mt-7 pt-5">
                <p className="text-3xl font-bold text-yellow-300">9.00</p>
                <p className="text-gray-500 text-xs mt-2">
                  Cumulative Grade Point Average (CGPA)
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="border border-yellow-400/20 bg-white/[0.03] rounded-2xl p-7 hover:border-yellow-400/60 transition"
            >
              <div className="text-4xl mb-6">🥉</div>
              <p className="text-yellow-300 text-xs tracking-widest">
                3RD PLACE
              </p>
              <h3 className="text-xl font-bold mt-5">
                Academic Topper – I CSE A
              </h3>
              <p className="text-gray-400 text-sm leading-7 mt-4">
                Secured 3rd place among Academic Toppers in the
                End Semester Examination – April 2026.
              </p>
              <div className="border-t border-white/10 mt-7 pt-5">
                <p className="text-3xl font-bold text-yellow-300">9.17</p>
                <p className="text-gray-500 text-xs mt-2">
                  Cumulative Grade Point Average (CGPA)
                </p>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="border-t border-white/10 py-24 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-violet-400 text-xs tracking-[3px]">
            08 / CONTACT
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mt-5">
            Let's create something{" "}
            <span className="text-violet-400">meaningful.</span>
          </h2>

          <p className="text-gray-400 mt-5 max-w-xl mx-auto leading-7">
            Have an idea or opportunity? Feel free to connect with me
            through any of the platforms below.
          </p>

          <div className="grid sm:grid-cols-2 gap-5 mt-14">

            <a
              href="mailto:hemarvnr@gmail.com"
              className="group p-6 rounded-2xl border border-white/10 bg-white/[0.03] hover:border-violet-400/60 hover:bg-violet-500/10 transition text-left"
            >
              <Mail className="text-violet-400 mb-4" size={26} />
              <p className="text-gray-500 text-xs tracking-widest">EMAIL</p>
              <p className="text-white mt-2 font-medium break-all">
                hemarvnr@gmail.com
              </p>
              <p className="text-violet-400 text-xs mt-3">Send an email ↗</p>
            </a>

            <a
              href="tel:+916383821796"
              className="group p-6 rounded-2xl border border-white/10 bg-white/[0.03] hover:border-violet-400/60 hover:bg-violet-500/10 transition text-left"
            >
              <Phone className="text-violet-400 mb-4" size={26} />
              <p className="text-gray-500 text-xs tracking-widest">MOBILE</p>
              <p className="text-white mt-2 font-medium">
                +91 63838 21796
              </p>
              <p className="text-violet-400 text-xs mt-3">Call ↗</p>
            </a>

            <a
              href="https://www.linkedin.com/in/hema-r-230533415/"
              target="_blank"
              rel="noreferrer"
              className="group p-6 rounded-2xl border border-white/10 bg-white/[0.03] hover:border-violet-400/60 hover:bg-violet-500/10 transition text-left"
            >
              <Linkedin className="text-violet-400 mb-4" size={26} />
              <p className="text-gray-500 text-xs tracking-widest">LINKEDIN</p>
              <p className="text-white mt-2 font-medium">Hema R</p>
              <p className="text-violet-400 text-xs mt-3">Connect with me ↗</p>
            </a>

            <a
              href="https://github.com/hema-1973"
              target="_blank"
              rel="noreferrer"
              className="group p-6 rounded-2xl border border-white/10 bg-white/[0.03] hover:border-violet-400/60 hover:bg-violet-500/10 transition text-left"
            >
              <Github className="text-violet-400 mb-4" size={26} />
              <p className="text-gray-500 text-xs tracking-widest">GITHUB</p>
              <p className="text-white mt-2 font-medium">hema-1973</p>
              <p className="text-violet-400 text-xs mt-3">Explore my repositories ↗</p>
            </a>

          </div>

          <div className="mt-5 p-6 rounded-2xl border border-white/10 bg-white/[0.03] flex flex-col sm:flex-row items-center justify-center gap-4">
            <MapPin className="text-violet-400" size={26} />
            <div className="text-center sm:text-left">
              <p className="text-gray-500 text-xs tracking-widest">LOCATION</p>
              <p className="text-white mt-2 font-medium">
                Virudhunagar – 626 001, Tamil Nadu, India
              </p>
            </div>
          </div>

          <p className="text-gray-500 text-sm mt-10">
            Thank you for visiting my portfolio!
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 py-7 px-8 flex flex-wrap justify-between gap-4 text-sm text-gray-500">
        <span className="text-white font-bold">
          HEMA<span className="text-violet-400">.DEV</span>
        </span>
        <span>© 2026 HEMA R. All rights reserved.</span>
      </footer>
    </main>
  )
}
