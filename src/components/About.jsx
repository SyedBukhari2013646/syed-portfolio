import { motion } from "framer-motion";
import { FaCode, FaLaptopCode, FaRocket } from "react-icons/fa";

const About = () => {
  return (
    <section
      id="about"
      className="relative min-h-screen bg-black py-32 px-6 overflow-hidden">
      {/* Background glow */}
      <div className="absolute w-[400px] h-[400px] rounded-full bg-blue-600/10 blur-[160px] top-40 right-0"></div>

      <div className="relative max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        {/* LEFT - Text */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}>
          <p className="uppercase tracking-[6px] text-blue-500 font-semibold mb-4">
            About Me
          </p>

          <h2 className="text-4xl md:text-5xl font-black mb-6">
            Turning Ideas Into
            <span className="text-blue-500 block">Real Products</span>
          </h2>

          <p className="text-gray-400 leading-8 mb-6">
            I'm a Full Stack Web Developer who enjoys building clean, fast, and
            responsive web experiences. I focus on writing maintainable code,
            understanding client goals, and shipping products that actually
            solve problems — not just look good in a screenshot.
          </p>

          <p className="text-gray-500 leading-8 mb-10">
            My work spans e-commerce platforms, interactive UI experiments,
            developer tools, and algorithm visualizations — combining frontend
            creativity with practical backend logic.
          </p>

          <div className="grid grid-cols-3 gap-6">
            <div className="text-center">
              <p className="text-3xl font-black text-blue-500">3+</p>
              <p className="text-gray-500 text-sm mt-1">
                Years Learning & Building
              </p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-black text-blue-500">10+</p>
              <p className="text-gray-500 text-sm mt-1">Projects Completed</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-black text-blue-500">100%</p>
              <p className="text-gray-500 text-sm mt-1">Commitment</p>
            </div>
          </div>
        </motion.div>

        {/* RIGHT - Cards */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="grid gap-6">
          <div className="p-8 rounded-2xl bg-white/5 border border-gray-800 backdrop-blur-md hover:border-blue-500/50 transition">
            <FaCode className="text-blue-500 text-3xl mb-4" />
            <h3 className="text-xl font-bold mb-2">Clean Code</h3>
            <p className="text-gray-500">
              Writing readable, scalable, and well-structured code that's easy
              to maintain and extend.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-white/5 border border-gray-800 backdrop-blur-md hover:border-blue-500/50 transition">
            <FaLaptopCode className="text-blue-500 text-3xl mb-4" />
            <h3 className="text-xl font-bold mb-2">Responsive Design</h3>
            <p className="text-gray-500">
              Every project is built mobile-first and tested across devices for
              a consistent experience.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-white/5 border border-gray-800 backdrop-blur-md hover:border-blue-500/50 transition">
            <FaRocket className="text-blue-500 text-3xl mb-4" />
            <h3 className="text-xl font-bold mb-2">Fast Delivery</h3>
            <p className="text-gray-500">
              Clear communication and steady progress updates so there are no
              surprises at deadline time.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
