import React from 'react';
import { motion } from 'motion/react';
import { Bell, Copy, FileText, TrendingUp } from 'lucide-react';

export const useCases = [
  {
    title: "Always Current on Tax Rules",
    description: "Delivers the latest updates across SALT and Federal taxes directly in your workflow.",
    icon: <TrendingUp className="w-6 h-6" />
  },
  {
    title: "Turn Raw Data into Insight",
    description: "Uses AI to locate, organize, and surface client insights hidden in client documents.",
    icon: <FileText className="w-6 h-6" />
  },
  {
    title: "Surface Savings & Risks",
    description: "Analyze your client data to unlock opportunities and spot risks proactively.",
    icon: <Bell className="w-6 h-6" />
  },
  {
    title: "Complex Advisory Ready",
    description: "Automates nexus studies, maps P&L, and handles K-1s for complex pass-through entities with accuracy.",
    icon: <Copy className="w-6 h-6" />
  }
];


const UseCases: React.FC = () => {
  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-purple-400 text-sm font-semibold mb-4 block">Use Case</span>
          <h2 className="text-3xl md:text-5xl font-bold">
            Focus on high-value client outcomes.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {useCases.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="bg-linear-to-br from-gray-900/20 to-gray-800/20 backdrop-blur-xl border border-white/10 rounded-2xl p-8 hover:border-gray-500/50 transition-all cursor-pointer"
            >
              <div className="w-12 h-12 bg-linear-to-br from-gray-500 to-gray-600 rounded-xl flex items-center justify-center mb-4">
                {item.icon}
              </div>
              <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
              <p className="text-gray-300">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UseCases;
