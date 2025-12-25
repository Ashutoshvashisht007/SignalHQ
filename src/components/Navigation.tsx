import React from 'react';
import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';

const Navigation: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-xl border-b border-white/10">
      <div className="px-4 lg:px-0 max-w-6xl mx-auto py-4 flex items-center justify-between">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2"
        >
          <div className="w-8 h-8 bg-linear-to-br from-gray-500 to-gray-600 rounded-lg flex items-center justify-center">
            <Sparkles className="w-5 h-5" />
          </div>
          <span className="text-xl font-bold">SignalsHQ</span>
        </motion.div>

        <div className="hidden md:flex items-center gap-8 text-sm">
          <a href="#" className="hover:text-gray-400 transition-colors">Features</a>
          <a href="#" className="hover:text-gray-400 transition-colors">Pricing</a>
          <a href="#" className="hover:text-gray-400 transition-colors">Use Case</a>
          <a href="#" className="hover:text-gray-400 transition-colors">Security</a>
          <a href="#" className="hover:text-gray-400 transition-colors">Resources</a>
          <a href="#" className="hover:text-gray-400 transition-colors">Contact</a>
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-6 py-2 bg-linear-to-r from-gray-600 to-gray-700 rounded-lg font-medium hover:shadow-lg hover:shadow-gray-500/50 transition-all"
        >
          Start Free Trial
        </motion.button>
      </div>
    </nav>
  );
};

export default Navigation;
