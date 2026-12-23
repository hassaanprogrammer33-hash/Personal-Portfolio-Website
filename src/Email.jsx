
import React, { useState } from "react";
import emailjs from "@emailjs/browser";

import { Mail, Send, FileText } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { UseGlobal } from "./AppProvider";

import CV from "./images/Muhammad_Hassaan_CV.pdf";

const Contact = () => {
  const { toggle } = UseGlobal();

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const [formField, setFormField] = useState({
    from_name: "",
    reply_to: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormField((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    setLoading(true);
    setStatus("");

    try {
      let response = await emailjs.send(
        "service_glqa5v9",
        "template_u60e789",
        formField,
        {
          publicKey: "-91fTmNdojfsAu30G",
        }
      );

      setStatus("success");
      console.log(response);

    } catch (error) {
      alert(error?.text || error?.message || "Unknown EmailJS Error");
      setStatus("error");

    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className={`px-4 py-20 sm:px-6 sm:py-24 ${
        toggle
          ? "bg-[#F7F7F5] text-black"
          : "bg-[#0E0F13] text-white"
      }`}
    >
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div
          className={`flex justify-between items-center border-b pb-8 mb-16 ${
            toggle ? "border-gray-200" : "border-white/10"
          }`}
        >
          <div>
            <p
              className={`text-sm tracking-widest mb-3 ${
                toggle ? "text-gray-600" : "text-emerald-400"
              }`}
            >
              ● CONTACT
            </p>

            <h2
              className={`text-3xl font-bold sm:text-4xl ${
                toggle ? "text-black" : "text-white"
              }`}
            >
              Get In Touch
            </h2>

            <p
              className={`mt-3 ${
                toggle ? "text-gray-600" : "text-gray-400"
              }`}
            >
              Feel free to reach out for projects or just to say hi.
            </p>
          </div>

          <span
            className={`hidden md:flex items-center gap-2 rounded-lg px-4 py-2 ${
              toggle
                ? "bg-white text-green-500"
                : "border border-white/10 text-emerald-400"
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-green-500"></span>
            Available for Work
          </span>
        </div>

        <div className="grid md:grid-cols-[0.8fr_1.2fr] gap-10">

          {/* Contact Information */}
          <div
            className={`rounded-2xl p-5 sm:p-8 ${
              toggle
                ? "bg-white border border-transparent"
                : "border border-white/10 bg-[#17181D]"
            }`}
          >
            <h3
              className={`text-2xl font-bold mb-3 ${
                toggle ? "text-black" : "text-white"
              }`}
            >
              Contact Information
            </h3>

            <p
              className={`mb-8 ${
                toggle ? "text-gray-600" : "text-gray-400"
              }`}
            >
              Reach out directly by email or connect with me.
            </p>

            {/* Email */}
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=hassaanprogrammer33@gmail.com"
              target="_blank"
              rel="noreferrer"
              className={`flex items-center gap-4 p-5 rounded-xl border mb-6 transition ${
                toggle
                  ? "bg-[#F7F7F5] border-gray-200 hover:border-indigo-500"
                  : "bg-[#202127] border-white/10 hover:border-emerald-400"
              }`}
            >
              <div
                className={`p-2 rounded-lg ${
                  toggle ? "bg-white" : "bg-transparent"
                }`}
              >
                <Mail
                  className={
                    toggle ? "text-black" : "text-emerald-400"
                  }
                />
              </div>

              <div>
                <p
                  className={`text-sm ${
                    toggle ? "text-black" : "text-gray-400"
                  }`}
                >
                  Primary Email
                </p>

                <p
                  className={`font-semibold break-all ${
                    toggle ? "text-black" : "text-white"
                  }`}
                >
                  hassaanprogrammer33@gmail.com
                </p>
              </div>
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/muhammad-hassaan2026/"
              target="_blank"
              rel="noreferrer"
              className={`flex items-center gap-4 p-5 rounded-xl border mb-4 transition ${
                toggle
                  ? "border-gray-200 hover:bg-[#F7F7F5]"
                  : "border-white/10 hover:bg-[#202127]"
              }`}
            >
              <FaLinkedin className="text-blue-500" />

              <div>
                <p
                  className={`font-semibold ${
                    toggle ? "text-black" : "text-white"
                  }`}
                >
                  LinkedIn
                </p>

                <p
                  className={`text-sm ${
                    toggle ? "text-gray-600" : "text-gray-400"
                  }`}
                >
                  Professional Network
                </p>
              </div>
            </a>

            {/* GitHub */}
            <a
              href="https://github.com/hassaanprogrammer33-hash"
              target="_blank"
              rel="noreferrer"
              className={`flex items-center gap-4 p-5 rounded-xl border mb-6 transition ${
                toggle
                  ? "border-gray-200 hover:bg-[#F7F7F5]"
                  : "border-white/10 hover:bg-[#202127]"
              }`}
            >
              <FaGithub
                className={toggle ? "text-black" : "text-white"}
              />

              <div>
                <p
                  className={`font-semibold ${
                    toggle ? "text-black" : "text-white"
                  }`}
                >
                  GitHub
                </p>

                <p
                  className={`text-sm ${
                    toggle ? "text-gray-600" : "text-gray-400"
                  }`}
                >
                  My Projects
                </p>
              </div>
            </a>

            {/* Download CV */}
            <a
              href={CV}
              download="Muhammad_Hassaan_CV.pdf"
              className={`flex items-center gap-3 p-5 rounded-xl border transition ${
                toggle
                  ? "bg-white border-gray-200 text-gray-600 hover:border-indigo-500"
                  : "bg-[#202127] border-white/10 text-white hover:border-emerald-400"
              }`}
            >
              <FileText />
              <span className="font-semibold">
                Download Resume (CV)
              </span>
            </a>
          </div>

          {/* Contact Form */}
          <div
            className={`rounded-2xl p-5 sm:p-8 ${
              toggle
                ? "bg-white border border-transparent"
                : "border border-white/10 bg-[#17181D]"
            }`}
          >
            <h3
              className={`text-2xl font-bold mb-3 ${
                toggle ? "text-black" : "text-white"
              }`}
            >
              Send a Message
            </h3>

            <p
              className={`mb-8 ${
                toggle ? "text-gray-500" : "text-gray-400"
              }`}
            >
              Send me a message and I'll get back to you.
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">

              <input
                type="text"
                name="from_name"
                placeholder="Your Name"
                value={formField.from_name}
                onChange={handleChange}
                required
                className={`w-full border rounded-xl p-4 outline-none transition ${
                  toggle
                    ? "bg-[#F7F7F5] text-white placeholder:text-gray-500 border-gray-200 focus:border-indigo-500"
                    : "bg-[#202127] text-white border-white/10 focus:border-emerald-400"
                }`}
              />

              <input
                type="email"
                name="reply_to"
                placeholder="Your Email"
                value={formField.reply_to}
                onChange={handleChange}
                required
                className={`w-full border rounded-xl p-4 outline-none transition ${
                  toggle
                    ? "bg-[#F7F7F5] text-white placeholder:text-gray-500 border-gray-200 focus:border-indigo-500"
                    : "bg-[#202127] text-white border-white/10 focus:border-emerald-400"
                }`}
              />

              <input
                type="text"
                name="subject"
                placeholder="Subject"
                value={formField.subject}
                onChange={handleChange}
                required
                className={`w-full border rounded-xl p-4 outline-none transition ${
                  toggle
                    ? "bg-[#F7F7F5] text-white placeholder:text-gray-500 border-gray-200 focus:border-indigo-500"
                    : "bg-[#202127] text-white border-white/10 focus:border-emerald-400"
                }`}
              />

              <textarea
                name="message"
                rows="6"
                placeholder="Write your message..."
                value={formField.message}
                onChange={handleChange}
                required
                className={`w-full border rounded-xl p-4 outline-none resize-none transition ${
                  toggle
                    ? "bg-[#F7F7F5] text-white placeholder:text-gray-500 border-gray-200 focus:border-indigo-500"
                    : "bg-[#202127] text-white border-white/10 focus:border-emerald-400"
                }`}
              />

              {status === "success" && (
                <p className="text-emerald-400">
                  Message sent successfully!
                </p>
              )}

              {status === "error" && (
                <p className="text-red-400">
                  Message could not be sent. Please try again.
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className={`w-full cursor-pointer flex justify-center items-center gap-3 font-bold p-4 rounded-xl transition disabled:opacity-50 ${
                  toggle
                    ? "bg-black hover:bg-[#262626] text-white"
                    : "bg-emerald-500 hover:bg-emerald-400 text-black"
                }`}
              >
                {loading ? "Sending..." : "Send Message"}
                <Send size={18} />
              </button>

            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
