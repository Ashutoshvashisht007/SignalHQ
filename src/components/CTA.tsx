import React from 'react';
import { motion } from 'motion/react';

const CTA: React.FC = () => {
  return (
    <section className="py-4 px-4 md:py-32 md:px-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="max-w-4xl mx-auto text-center bg-linear-to-br from-gray-900/40 to-gray-800/40 backdrop-blur-xl border border-white/10 rounded-3xl p-16"
      >
        <h2 className="text-3xl md:text-5xl font-bold mb-6">
          Ready to Transform Your Tax Practice?
        </h2>
        <p className="text-xl text-gray-300 mb-10">
          Join leading tax firms using AI to scale their practice
        </p>
        <div className="flex items-center justify-center gap-4">
          <button className="px-2 py-2 md:px-10 md:py-5 bg-linear-to-r from-gray-600 to-gray-700 rounded-xl font-semibold text-lg hover:shadow-2xl hover:shadow-gray-500/50 transition-all hover:scale-105">
            Start Free Trial
          </button>
          <button className="px-2 py-2 md:px-10 md:py-5 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl font-semibold text-lg hover:bg-white/20 transition-all">
            Schedule Demo
          </button>
        </div>
      </motion.div>
    </section>
  );
};

export default CTA;
