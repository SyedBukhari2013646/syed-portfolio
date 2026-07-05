import { motion } from "framer-motion";
import {
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaHtml5,
  FaCss3Alt,
  FaWordpress,
} from "react-icons/fa";
import {
  SiJavascript,
  SiTailwindcss,
  SiSass,
  SiExpress,
  SiMongodb,
  SiFirebase,
} from "react-icons/si";

const categories = [
  {
    title: "Frontend Development",
    description:
      "I build interfaces that feel fast and intentional — clean layouts, smooth interactions, and pixel-accurate responsive design across every screen size.",
    tools: [
      { icon: <FaReact />, name: "React" },
      { icon: <SiJavascript />, name: "JavaScript" },
      { icon: <FaHtml5 />, name: "HTML5" },
      { icon: <FaCss3Alt />, name: "CSS3" },
      { icon: <SiTailwindcss />, name: "Tailwind" },
      { icon: <SiSass />, name: "Sass" },
    ],
  },
  {
    title: "Backend & APIs",
    description:
      "I connect the frontend to real data — building APIs, handling authentication, and structuring backends that scale without breaking.",
    tools: [
      { icon: <FaNodeJs />, name: "Node.js" },
      { icon: <SiExpress />, name: "Express" },
      { icon: <SiMongodb />, name: "MongoDB" },
      { icon: <SiFirebase />, name: "Firebase" },
    ],
  },
  {
    title: "Platforms & Workflow",
    description:
      "I work the way professional teams do — version control, clean commits, and CMS platforms clients can manage themselves after handoff.",
    tools: [
      { icon: <FaWordpress />, name: "WordPress" },
      { icon: <FaGitAlt />, name: "Git" },
      { icon: <FaGithub />, name: "GitHub" },
    ],
  },
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="relative min-h-screen bg-black py-32 px-6 overflow-hidden">
      <div className="absolute w-[450px] h-[450px] rounded-full bg-blue-600/10 blur-[180px] top-10 left-0"></div>
      <div className="absolute w-[350px] h-[350px] rounded-full bg-purple-600/10 blur-[160px] bottom-10 right-0"></div>

      <div className="relative max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20">
          <p className="uppercase tracking-[6px] text-blue-500 font-semibold mb-4">
            What I Bring
          </p>
          <h2 className="text-4xl md:text-5xl font-black">
            Skills That <span className="text-blue-500">Deliver Results</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.15 }}
              className="p-8 rounded-2xl bg-white/5 border border-gray-800 backdrop-blur-md hover:border-blue-500/50 hover:shadow-[0_0_30px_rgba(59,130,246,0.15)] transition-all">
              <h3 className="text-xl font-bold mb-3 text-white">{cat.title}</h3>
              <p className="text-gray-500 leading-7 mb-6">{cat.description}</p>

              <div className="flex flex-wrap gap-3">
                {cat.tools.map((tool) => (
                  <div
                    key={tool.name}
                    className="flex items-center gap-2 px-4 py-2 rounded-full bg-black/40 border border-gray-800 hover:border-blue-500/50 transition-colors">
                    <span className="text-blue-500 text-lg">{tool.icon}</span>
                    <span className="text-sm text-gray-300">{tool.name}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
