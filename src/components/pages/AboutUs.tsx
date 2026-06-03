import { motion } from "framer-motion";

const stats = [
  { number: "10K+", label: "Users" },
  { number: "500+", label: "AI Insights Generated Daily" },
  { number: "99.9%", label: "Uptime" },
];

const features = [
  {
    title: "AI-Driven Insights",
    desc: "Get smart recommendations tailored to your financial habits.",
    icon: "🤖",
  },
  {
    title: "Secure & Private",
    desc: "We prioritize your data security and privacy above everything.",
    icon: "🔐",
  },
  {
    title: "User-Friendly",
    desc: "Intuitive design to make finance management easy for everyone.",
    icon: "✨",
  },
];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, delay },
});

export default function About() {
  return (
    <div className="min-h-screen bg-gray-50 px-6 py-16">

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-2xl mx-auto"
      >
        <span className="inline-block bg-indigo-100 text-indigo-600 text-xs font-semibold tracking-widest uppercase px-4 py-1.5 rounded-full mb-5">
          About Us
        </span>
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
          About Finova
        </h1>
        <p className="text-gray-500 text-lg leading-relaxed">
          Finova is designed to empower users with smart financial tools, making
          finance management simple, secure, and insightful.
        </p>
      </motion.div>

      {/* Mission & Vision — side by side, no image */}
      <div className="mt-20 max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
        {[
          {
            label: "Our Mission",
            text: "To simplify financial management and provide AI-driven insights to help users make smarter decisions and achieve their goals faster.",
          },
          {
            label: "Our Vision",
            text: "To be the most trusted and intelligent financial assistant for individuals and businesses, creating a future where finance is transparent, manageable, and stress-free.",
          },
        ].map((item, i) => (
          <motion.div
            key={i}
            {...fadeUp(i * 0.15)}
            className="bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition"
          >
            <div className="w-10 h-1 bg-indigo-500 rounded-full mb-5" />
            <h2 className="text-xl font-bold text-gray-800 mb-3">{item.label}</h2>
            <p className="text-gray-500 leading-relaxed">{item.text}</p>
          </motion.div>
        ))}
      </div>

      {/* Stats */}
      <div className="mt-16 max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            {...fadeUp(i * 0.2)}
            className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition"
          >
            <h3 className="text-3xl font-bold text-indigo-600 mb-1">{stat.number}</h3>
            <p className="text-gray-500 text-sm font-medium">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Why Choose Finova */}
      <div className="mt-20 max-w-4xl mx-auto">
        <motion.h2
          {...fadeUp(0)}
          className="text-3xl font-bold text-gray-800 text-center mb-10"
        >
          Why Choose Finova?
        </motion.h2>

        <div className="grid gap-6 sm:grid-cols-3">
          {features.map((item, i) => (
            <motion.div
              key={i}
              {...fadeUp(i * 0.15)}
              className="bg-gradient-to-tr from-indigo-50 to-violet-50 rounded-2xl p-8 shadow-md text-center hover:shadow-xl transition"
            >
              <div className="text-4xl mb-4">{item.icon}</div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">{item.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}