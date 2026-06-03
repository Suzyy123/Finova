import { motion } from "framer-motion";

const features = [
  {
    title: "Secure Authentication",
    desc: "Login and registration with strong authentication to keep user data safe and private.",
    icon: "🔐",
  },
  {
    title: "AI Financial Assistance",
    desc: "Smart insights and suggestions to help users make better financial decisions.",
    icon: "🤖",
  },
  {
    title: "User-Friendly Interface",
    desc: "Clean, simple, and intuitive UI designed for smooth navigation.",
    icon: "✨",
  },
  {
    title: "Role-Based Access",
    desc: "Different access levels for users and admins to manage data efficiently.",
    icon: "🧩",
  },
  {
    title: "Real-Time Data",
    desc: "Instant updates and accurate financial information when you need it.",
    icon: "⚡",
  },
  {
    title: "Scalable System",
    desc: "Built to grow with more users and advanced features in the future.",
    icon: "📈",
  },
];

export default function Features() {
  return (
    <div className="min-h-screen bg-gray-50 px-6 py-16">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-3xl mx-auto"
      >
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-3">
          Finova Features
        </h1>
        <p className="text-gray-500 text-lg">
          Modern financial tools powered by AI for smarter decision-making
        </p>
      </motion.div>

      {/* Features Grid */}
      <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
        {features.map((feature, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, type: "spring", stiffness: 100 }}
            className="bg-white rounded-xl p-8 shadow-md hover:shadow-xl hover:scale-105 transition-transform duration-300 flex flex-col items-center text-center"
          >
            <div className="text-5xl mb-5 bg-gradient-to-tr from-indigo-400 to-violet-400 text-white rounded-full w-16 h-16 flex items-center justify-center">
              {feature.icon}
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">{feature.title}</h3>
            <p className="text-gray-500 text-sm leading-relaxed">{feature.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
