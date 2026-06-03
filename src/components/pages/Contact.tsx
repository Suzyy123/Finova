import { motion } from "framer-motion";

export default function Contact() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-violet-50 px-6 py-16 flex flex-col items-center">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-2xl"
      >
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-3">
          Get in Touch
        </h1>
        <p className="text-gray-500 text-lg">
          Have questions or want to learn more? Send us a message and we’ll respond quickly.
        </p>
      </motion.div>

      {/* Contact Form */}
      <motion.form
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mt-12 w-full max-w-lg bg-white rounded-2xl p-10 shadow-lg"
      >
        <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-2">Name</label>
          <input
            type="text"
            placeholder="Your Name"
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-2">Email</label>
          <input
            type="email"
            placeholder="Your Email"
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
        </div>
        <div className="mb-6">
          <label className="block text-gray-700 font-medium mb-2">Message</label>
          <textarea
            rows={5}
            placeholder="Your Message"
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400"
          ></textarea>
        </div>
        <button
          type="submit"
          className="w-full bg-indigo-600 text-white py-3 rounded-xl hover:bg-indigo-700 transition"
        >
          Send Message
        </button>
      </motion.form>

      {/* Contact Info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-8"
      >
        {[
          { icon: "📧", label: "Email", value: "support@finova.com" },
          { icon: "📞", label: "Phone", value: "+123 456 7890" },
          { icon: "📍", label: "Address", value: "123 Finova Street, Finance City" },
        ].map((item, idx) => (
          <div
            key={idx}
            className="flex items-center gap-4 bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition w-64 justify-center"
          >
            <span className="text-3xl">{item.icon}</span>
            <div className="text-center">
              <p className="font-semibold text-gray-800">{item.label}</p>
              <p className="text-gray-500 text-sm">{item.value}</p>
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
