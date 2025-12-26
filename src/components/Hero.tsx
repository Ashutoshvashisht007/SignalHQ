import React from 'react';
import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="pt-40 pb-30 px-10 relative overflow-hidden">
      <motion.div
        className="absolute inset-0 opacity-30"
        animate={{
          backgroundPosition: ['0% 0%', '100% 100%'],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          repeatType: 'reverse'
        }}
        style={{
          backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(107, 114, 128, 0.4) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(75, 85, 99, 0.4) 0%, transparent 50%)',
          backgroundSize: '200% 200%'
        }}
      />

      <div className="max-w-5xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-4 py-2 bg-purple-500/20 border border-purple-500/30 rounded-full mb-8"
        >
          <Sparkles className="w-4 h-4 text-gray-400" />
          <span className="text-sm text-gray-300">AI Powered Tax Intelligence</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-2xl md:text-6xl lg:text-7xl font-bold mb-6 bg-linear-to-r from-white via-gray-200 to-gray-300 bg-clip-text text-transparent leading-tight"
        >
          Powering Tax Experts.<br />Fueling Firm Growth.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto"
        >
          Smart Automation Built for Scaling Tax Firms
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex items-center justify-center gap-4"
        >
          <button className="px-3 md:px-8 py-4 bg-linear-to-r from-gray-600 to-gray-700 rounded-xl font-semibold text-lg hover:shadow-2xl hover:shadow-gray-500/50 transition-all hover:scale-105">
            Start Free Trial
          </button>
          <button className="px-3 md:px-8 py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl font-semibold text-lg hover:bg-white/20 transition-all">
            Book a Demo
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
