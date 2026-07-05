import { FaGithub, FaLinkedin, FaArrowDown } from "react-icons/fa";
import { Typewriter } from "react-simple-typewriter";
import { motion } from "framer-motion";
import profile from "../assets/images/profile.png";

const GITHUB_URL = "https://github.com/SyedBukhari2013646";
const LINKEDIN_URL = "https://www.linkedin.com/in/syed-bukhari-b17065420/";

const scrollToSection = (id) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
};

const Hero = () => {
  return (
    <section className="relative min-h-screen bg-black overflow-hidden flex items-center justify-center px-6">
      {/* Background Glow */}
      <div className="absolute w-[500px] h-[500px] rounded-full bg-blue-600/20 blur-[180px] top-20 left-1/2 -translate-x-1/2"></div>

      <div className="relative max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        {/* LEFT */}

        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}>
          <p className="uppercase tracking-[6px] text-blue-500 font-semibold mb-4">
            Welcome
          </p>

          <h1 className="text-5xl md:text-7xl font-black leading-tight">
            Hi, I'm
            <span className="text-blue-500 block">Syed Muhammad</span>
            Ahmed Bukhari
          </h1>

          <h2 className="text-2xl text-gray-400 mt-6 font-semibold">
            <Typewriter
              words={[
                "Full Stack Developer",
                "Frontend Engineer",
                "React Developer",
                "JavaScript Enthusiast",
              ]}
              loop={0}
              cursor
              cursorStyle="|"
              typeSpeed={70}
              deleteSpeed={40}
              delaySpeed={1800}
            />
          </h2>

          <p className="text-gray-500 mt-8 leading-8 max-w-xl">
            Passionate Full Stack Web Developer focused on creating modern,
            responsive and beautiful web experiences using React, JavaScript,
            Tailwind CSS and the latest web technologies.
          </p>

          <div className="flex gap-5 mt-10 flex-wrap">
            <button
              onClick={() => scrollToSection("contact")}
              className="px-8 py-4 bg-blue-600 rounded-full hover:bg-blue-500 transition">
              Hire Me
            </button>

            <button
              onClick={() => scrollToSection("projects")}
              className="px-8 py-4 border border-gray-700 rounded-full hover:border-blue-500 transition">
              View Work
            </button>
          </div>

          <div className="flex gap-6 mt-10 text-3xl">
            <button
              onClick={() => window.open(GITHUB_URL, "_blank")}
              className="hover:text-blue-500 cursor-pointer transition">
              <FaGithub />
            </button>

            {LINKEDIN_URL && (
              <button
                onClick={() => window.open(LINKEDIN_URL, "_blank")}
                className="hover:text-blue-500 cursor-pointer transition">
                <FaLinkedin />
              </button>
            )}
          </div>
        </motion.div>

        {/* RIGHT */}

        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="flex justify-center">
          <div className="relative w-[340px] h-[460px] mx-auto">
            {/* Decorative circle sitting behind, aligned to same bottom as photo */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[320px] h-[320px] rounded-full bg-gradient-to-br from-blue-500 to-purple-600 shadow-[0_0_60px_rgba(59,130,246,0.5)]"></div>

            {/* Soft glow behind everything */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[360px] h-[360px] rounded-full bg-blue-500 blur-[100px] opacity-30"></div>

            {/* Photo — overflows above the circle, flush at the bottom so nothing peeks out below */}
            <img
              src={profile}
              alt="Syed Muhammad Ahmed Bukhari"
              className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[320px] h-[460px] object-cover object-top z-10"
            />
          </div>
        </motion.div>
      </div>

      {/* Scroll */}

      <div className="absolute bottom-10 animate-bounce">
        <FaArrowDown className="text-gray-400 text-2xl" />
      </div>
    </section>
  );
};

export default Hero;
