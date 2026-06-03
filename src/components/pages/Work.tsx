import { motion } from "framer-motion";

const steps = [
  {
    title: "Sign Up & Login",
    desc: "Create an account securely and log in to access your personalized financial dashboard.",
    icon: "📝",
  },
  {
    title: "Connect Accounts",
    desc: "Link your bank or financial accounts to get real-time insights and updates.",
    icon: "🔗",
  },
  {
    title: "Get AI Suggestions",
    desc: "Receive smart AI-driven recommendations tailored to your spending and savings habits.",
    icon: "🤖",
  },
  {
    title: "Track Your Progress",
    desc: "Monitor your finances, track expenses, and visualize growth with easy-to-read charts.",
    icon: "📊",
  },
  {
    title: "Achieve Goals",
    desc: "Set financial goals and watch your progress with actionable insights and reminders.",
    icon: "🎯",
  },
];

export default function Work() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 px-6 py-16">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-3xl mx-auto"
      >
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-3">
          How Finova Works
        </h1>
        <p className="text-gray-500 text-lg">
          A simple, step-by-step process to manage your finances smarter.
        </p>
      </motion.div>

      {/* Steps */}
      <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
        {steps.map((step, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.15, type: "spring", stiffness: 100 }}
            className="bg-white rounded-xl p-8 shadow-md hover:shadow-xl hover:scale-105 transition-transform duration-300 flex flex-col items-center text-center"
          >
            <div className="text-5xl mb-5 bg-gradient-to-tr from-indigo-400 to-violet-400 text-white rounded-full w-16 h-16 flex items-center justify-center">
              {step.icon}
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">{step.title}</h3>
            <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
