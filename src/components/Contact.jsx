import emailjs from "@emailjs/browser";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaMapMarkerAlt,
  FaWhatsapp,
  FaPhoneAlt,
} from "react-icons/fa";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState("idle"); // idle | sending | sent

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          from_email: form.email,
          subject: form.subject,
          message: form.message,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      setStatus("sent");

      setForm({
        name: "",
        email: "",
        subject: "",
        message: "",
      });

      setTimeout(() => {
        setStatus("idle");
      }, 3000);
    } catch (error) {
      console.error(error);
      alert("Unable to send message. Please try again.");
      setStatus("idle");
    }
  };

  return (
    <section
      id="contact"
      className="relative min-h-screen bg-black py-32 px-6 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-20 left-1/4 w-[500px] h-[500px] rounded-full bg-blue-600/10 blur-[180px]" />
      <div className="absolute bottom-10 right-0 w-[400px] h-[400px] rounded-full bg-cyan-500/10 blur-[180px]" />

      <div className="relative max-w-7xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20">
          <p className="uppercase tracking-[7px] text-blue-500 font-semibold mb-4">
            CONTACT ME
          </p>

          <h2 className="text-4xl md:text-6xl font-black leading-tight">
            Let's Create
            <span className="text-blue-500"> Something Amazing</span>
          </h2>

          <p className="text-gray-400 mt-6 max-w-2xl mx-auto text-lg leading-8">
            Whether you're looking for a Frontend Developer, React Developer,
            JavaScript Engineer or simply want to discuss an exciting idea, I'd
            love to hear from you.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* ================= LEFT SIDE ================= */}

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-2 space-y-6">
            {/* Intro Card */}

            <div className="rounded-3xl border border-blue-500/20 bg-white/5 backdrop-blur-xl p-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-green-500/30 bg-green-500/10 px-4 py-2 text-green-400 text-sm mb-6">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                Available for Freelance & Full-Time
              </div>

              <h3 className="text-3xl font-bold mb-4">
                Let's Work Together 🚀
              </h3>

              <p className="text-gray-400 leading-8">
                I enjoy building beautiful, responsive and scalable web
                applications. Feel free to reach out through email, WhatsApp or
                GitHub.
              </p>
            </div>

            {/* EMAIL */}

            <a
              href="mailto:syedbukhari03249334041@gmail.com"
              className="group flex items-center gap-5 rounded-2xl border border-gray-800 bg-white/5 backdrop-blur-xl p-6 hover:border-blue-500 hover:shadow-[0_0_35px_rgba(59,130,246,.25)] transition-all duration-300">
              <div className="w-14 h-14 rounded-full bg-blue-600/10 flex items-center justify-center text-blue-500 text-2xl group-hover:scale-110 transition">
                <FaEnvelope />
              </div>

              <div>
                <p className="text-gray-500 text-sm">Email</p>

                <p className="font-semibold break-all">
                  syedbukhari03249334041@gmail.com
                </p>
              </div>
            </a>

            {/* PHONE */}

            <a
              href="tel:+923369776433"
              className="group flex items-center gap-5 rounded-2xl border border-gray-800 bg-white/5 backdrop-blur-xl p-6 hover:border-blue-500 hover:shadow-[0_0_35px_rgba(59,130,246,.25)] transition-all duration-300">
              <div className="w-14 h-14 rounded-full bg-blue-600/10 flex items-center justify-center text-blue-500 text-2xl group-hover:scale-110 transition">
                <FaPhoneAlt />
              </div>

              <div>
                <p className="text-gray-500 text-sm">Phone</p>

                <p className="font-semibold">+92 336 9776433</p>
              </div>
            </a>

            {/* WHATSAPP */}

            <a
              href="https://wa.me/923369776433"
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-5 rounded-2xl border border-gray-800 bg-white/5 backdrop-blur-xl p-6 hover:border-green-500 hover:shadow-[0_0_35px_rgba(34,197,94,.25)] transition-all duration-300">
              <div className="w-14 h-14 rounded-full bg-green-600/10 flex items-center justify-center text-green-500 text-2xl group-hover:scale-110 transition">
                <FaWhatsapp />
              </div>

              <div>
                <p className="text-gray-500 text-sm">WhatsApp</p>

                <p className="font-semibold">Chat with me instantly</p>
              </div>
            </a>
            {/* LOCATION */}

            <div className="group flex items-center gap-5 rounded-2xl border border-gray-800 bg-white/5 backdrop-blur-xl p-6 hover:border-blue-500 hover:shadow-[0_0_35px_rgba(59,130,246,.25)] transition-all duration-300">
              <div className="w-14 h-14 rounded-full bg-blue-600/10 flex items-center justify-center text-blue-500 text-2xl group-hover:scale-110 transition">
                <FaMapMarkerAlt />
              </div>

              <div>
                <p className="text-gray-500 text-sm">Location</p>

                <p className="font-semibold">Attock, Punjab, Pakistan</p>
              </div>
            </div>

            {/* SOCIAL BUTTONS */}

            <div className="flex gap-5 pt-3">
              <button
                onClick={() =>
                  window.open("https://github.com/SyedBukhari2013646", "_blank")
                }
                className="w-16 h-16 rounded-full border border-gray-800 bg-white/5 flex items-center justify-center text-2xl hover:bg-blue-600 hover:border-blue-600 hover:scale-110 transition-all duration-300">
                <FaGithub />
              </button>

              <button
                onClick={() => window.open("https://linkedin.com", "_blank")}
                className="w-16 h-16 rounded-full border border-gray-800 bg-white/5 flex items-center justify-center text-2xl hover:bg-blue-600 hover:border-blue-600 hover:scale-110 transition-all duration-300">
                <FaLinkedin />
              </button>
            </div>
          </motion.div>

          {/* ================= RIGHT SIDE ================= */}

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-3 rounded-3xl border border-gray-800 bg-white/5 backdrop-blur-xl p-8 md:p-10 flex flex-col gap-6 hover:border-blue-500/30 transition-all">
            <h3 className="text-3xl font-bold mb-2">Send Me a Message</h3>

            <p className="text-gray-400 mb-2">
              Fill out the form below and I'll get back to you as soon as
              possible.
            </p>

            <div>
              <label className="text-gray-400 text-sm mb-2 block">
                Full Name
              </label>

              <input
                type="text"
                name="name"
                required
                value={form.name}
                onChange={handleChange}
                placeholder="John Doe"
                className="w-full rounded-xl border border-gray-800 bg-black/40 px-5 py-4 text-white outline-none focus:border-blue-500 focus:shadow-[0_0_20px_rgba(59,130,246,.35)] transition-all"
              />
            </div>

            <div>
              <label className="text-gray-400 text-sm mb-2 block">
                Email Address
              </label>

              <input
                type="email"
                name="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="john@example.com"
                className="w-full rounded-xl border border-gray-800 bg-black/40 px-5 py-4 text-white outline-none focus:border-blue-500 focus:shadow-[0_0_20px_rgba(59,130,246,.35)] transition-all"
              />
            </div>
            <div>
              <label className="text-gray-400 text-sm mb-2 block">
                Subject
              </label>

              <input
                type="text"
                name="subject"
                required
                value={form.subject}
                onChange={handleChange}
                placeholder="Project Inquiry"
                className="w-full rounded-xl border border-gray-800 bg-black/40 px-5 py-4 text-white outline-none focus:border-blue-500 focus:shadow-[0_0_20px_rgba(59,130,246,.35)] transition-all"
              />
            </div>

            <div>
              <label className="text-gray-400 text-sm mb-2 block">
                Message
              </label>

              <textarea
                rows={6}
                name="message"
                required
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me about your project..."
                className="w-full resize-none rounded-xl border border-gray-800 bg-black/40 px-5 py-4 text-white outline-none focus:border-blue-500 focus:shadow-[0_0_20px_rgba(59,130,246,.35)] transition-all"
              />
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              className="group mt-4 rounded-xl bg-blue-600 py-4 text-lg font-semibold hover:bg-blue-500 hover:shadow-[0_0_35px_rgba(59,130,246,.45)] transition-all duration-300 disabled:opacity-50">
              {status === "sending"
                ? "Sending..."
                : status === "sent"
                ? "✓ Message Sent"
                : "Send Message"}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
