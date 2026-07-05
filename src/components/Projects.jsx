import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const projects = [
  {
    title: "Ittar Al Layl",
    description:
      "A premium e-commerce platform featuring secure checkout, responsive UI, dynamic product pages, and smooth CSS animations for an engaging shopping experience.",
    tags: ["React", "JavaScript", "CSS Animation", "E-commerce"],
    github: "https://github.com/SyedBukhari2013646",
    demo: "https://harris-attar-project.vercel.app/",
    color: "from-blue-600/30 to-purple-600/30",
  },
  {
    title: "Furniture Landing Page",
    description:
      "A modern furniture website with elegant layouts, responsive design, smooth animations, and an intuitive shopping experience.",
    tags: ["HTML", "CSS", "JavaScript", "Responsive Design"],
    github: "https://github.com/SyedBukhari2013646",
    demo: "https://harris-furniture-project.vercel.app/",
    color: "from-purple-600/30 to-pink-600/30",
  },
  {
    title: "Product Launch",
    description:
      "A high-converting product launch landing page featuring modern UI, engaging animations, and responsive design optimized for marketing campaigns.",
    tags: ["React", "JavaScript", "Tailwind CSS", "Landing Page"],
    github: "https://github.com/SyedBukhari2013646",
    demo: "https://harris-product-launch-project.vercel.app/",
    color: "from-cyan-600/30 to-blue-600/30",
  },
  {
    title: "Forkify",
    description:
      "A recipe search application powered by API integration, allowing users to search, bookmark, and manage recipes with a clean interactive interface.",
    tags: ["JavaScript", "API", "MVC", "Parcel"],
    github: "https://github.com/SyedBukhari2013646",
    demo: "https://18-forkify-yyo4.vercel.app/",
    color: "from-green-600/30 to-blue-600/30",
  },
  {
    title: "Omnifood",
    description:
      "A responsive food subscription website showcasing modern layouts, accessibility best practices, and performance-focused frontend development.",
    tags: ["HTML", "CSS", "JavaScript", "Responsive"],
    github: "https://github.com/SyedBukhari2013646",
    demo: "https://ahmed-omnifood-project.vercel.app/",
    color: "from-orange-600/30 to-red-600/30",
  },
  {
    title: "Nexter",
    description:
      "A premium real estate landing page built with CSS Grid, responsive layouts, and modern design principles for luxury property listings.",
    tags: ["HTML", "SCSS", "CSS Grid", "Responsive"],
    github: "https://github.com/SyedBukhari2013646",
    demo: "https://ahmed-nexter-project-c9b8.vercel.app/",
    color: "from-indigo-600/30 to-blue-600/30",
  },
  {
    title: "Mapty",
    description:
      "A workout tracking application that integrates interactive maps, geolocation, and local storage to manage running and cycling activities.",
    tags: ["JavaScript", "Leaflet", "Geolocation", "API"],
    github: "https://github.com/SyedBukhari2013646",
    demo: "https://15-mapty.vercel.app/",
    color: "from-emerald-600/30 to-cyan-600/30",
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="relative min-h-screen bg-black py-32 px-6 overflow-hidden">
      <div className="absolute w-[500px] h-[500px] rounded-full bg-blue-600/10 blur-[200px] top-0 right-1/4"></div>

      <div className="relative max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20">
          <p className="uppercase tracking-[6px] text-blue-500 font-semibold mb-4">
            Portfolio
          </p>
          <h2 className="text-4xl md:text-5xl font-black">
            Featured <span className="text-blue-500">Projects</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.12 }}
              whileHover={{ y: -6 }}
              className="group relative rounded-2xl overflow-hidden border border-gray-800 bg-white/5 backdrop-blur-md hover:border-blue-500/50 transition-all">
              <div
                className={`h-48 bg-gradient-to-br ${project.color} relative flex items-center justify-center overflow-hidden`}>
                <span className="text-5xl font-black text-white/10 group-hover:text-white/20 transition-all duration-500 group-hover:scale-110">
                  {project.title.split(" ")[0]}
                </span>

                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center gap-4 transition-opacity duration-300">
                  <button
                    onClick={() => window.open(project.github, "_blank")}
                    className="w-12 h-12 rounded-full bg-white/10 border border-gray-700 flex items-center justify-center hover:bg-blue-600 hover:border-blue-600 transition">
                    <FaGithub className="text-xl" />
                  </button>
                  <button
                    onClick={() => window.open(project.demo, "_blank")}
                    className="w-12 h-12 rounded-full bg-white/10 border border-gray-700 flex items-center justify-center hover:bg-blue-600 hover:border-blue-600 transition">
                    <FaExternalLinkAlt className="text-lg" />
                  </button>
                </div>
              </div>

              <div className="p-8">
                <h3 className="text-2xl font-bold mb-3 group-hover:text-blue-500 transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-500 leading-7 mb-6">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-3 py-1 rounded-full border border-gray-700 text-gray-400 group-hover:border-blue-500/50 group-hover:text-blue-400 transition-colors">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
