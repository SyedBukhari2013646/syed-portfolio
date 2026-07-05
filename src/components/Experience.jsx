import { motion } from "framer-motion";
import { FaBriefcase, FaLaptopCode, FaGraduationCap } from "react-icons/fa";

const experiences = [
  {
    icon: <FaBriefcase />,
    title: "Freelance Full-Stack Developer",
    place: "Self-Employed / Upwork",
    period: "2023 — Present",
    description:
      "Started my journey focused on backend logic and problem-solving, then expanded into full-stack development. Today I build complete web applications end-to-end — from responsive React interfaces to Node.js backends — for clients who need reliable, production-ready solutions.",
  },
  {
    icon: <FaLaptopCode />,
    title: "Independent Project Development",
    place: "Personal / Open Source",
    period: "2023 — Present",
    description:
      "Built and shipped multiple real-world projects — e-commerce platforms, algorithm visualizers, and interactive UI experiments — all documented and open-source on GitHub, reflecting steady growth from backend fundamentals to full-stack delivery.",
  },
  {
    icon: <FaGraduationCap />,
    title: "BS Computer Science — Software Engineering",
    place: "COMSATS University Islamabad, Attock Campus",
    period: "8th Semester — Expected 2027",
    description:
      "Currently in my final year, applying core computer science and software engineering principles directly to real client projects and freelance work alongside my studies.",
  },
];

const Experience = () => {
  return (
    <section
      id="experience"
      className="relative min-h-screen bg-black py-32 px-6 overflow-hidden">
      <div className="absolute w-[450px] h-[450px] rounded-full bg-blue-600/10 blur-[180px] bottom-0 left-1/3"></div>

      <div className="relative max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-24">
          <p className="uppercase tracking-[6px] text-blue-500 font-semibold mb-4">
            Journey
          </p>
          <h2 className="text-4xl md:text-5xl font-black">
            My <span className="text-blue-500">Experience</span>
          </h2>
        </motion.div>

        <div className="relative">
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-blue-600/0 via-blue-500/60 to-blue-600/0 hidden md:block"></div>

          <div className="space-y-16">
            {experiences.map((exp, i) => {
              const isLeft = i % 2 === 0;
              return (
                <motion.div
                  key={exp.title}
                  initial={{ opacity: 0, x: isLeft ? -60 : 60 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: i * 0.1 }}
                  className={`relative flex flex-col md:flex-row items-center gap-8 ${
                    isLeft ? "md:flex-row" : "md:flex-row-reverse"
                  }`}>
                  <div className="md:w-1/2 w-full">
                    <div
                      className={`p-8 rounded-2xl bg-white/5 border border-gray-800 backdrop-blur-md hover:border-blue-500/50 hover:shadow-[0_0_30px_rgba(59,130,246,0.15)] transition-all ${
                        isLeft ? "md:text-right" : "md:text-left"
                      }`}>
                      <p className="text-blue-500 text-sm font-semibold mb-2">
                        {exp.period}
                      </p>
                      <h3 className="text-xl font-bold mb-1">{exp.title}</h3>
                      <p className="text-gray-500 text-sm mb-4">{exp.place}</p>
                      <p className="text-gray-400 leading-7">
                        {exp.description}
                      </p>
                    </div>
                  </div>

                  <div className="relative z-10 flex-shrink-0">
                    <div className="w-14 h-14 rounded-full bg-black border-2 border-blue-500 flex items-center justify-center text-blue-500 text-xl shadow-[0_0_20px_rgba(59,130,246,0.5)]">
                      {exp.icon}
                    </div>
                  </div>

                  <div className="md:w-1/2 w-full hidden md:block"></div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
