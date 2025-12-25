import { motion } from 'motion/react';
import { TrendingUp, FileText, Bell, Copy, ChevronRight } from 'lucide-react';

export const cards = [
  {
    icon: <TrendingUp className="w-6 h-6 text-purple-400" />,
    title: "Always Current",
    description: "Latest updates across SALT and Federal taxes.",
    color: "group-hover:shadow-purple-500/10",
    border: "hover:border-purple-500/50",
    gridClass: "col-span-12 md:col-span-7 h-[300px]"
  },
  {
    icon: <FileText className="w-6 h-6 text-blue-400" />,
    title: "Data Insights",
    description: "AI-powered client document organization.",
    color: "group-hover:shadow-blue-500/10",
    border: "hover:border-blue-500/50",
    gridClass: "col-span-12 md:col-span-5 h-[300px]"
  },
  {
    icon: <Bell className="w-6 h-6 text-orange-400" />,
    title: "Proactive Risks",
    description: "Unlock opportunities and spot risks before they happen.",
    color: "group-hover:shadow-orange-500/10",
    border: "hover:border-orange-500/50",
    gridClass: "col-span-12 md:col-span-5 h-[300px]"
  },
  {
    icon: <Copy className="w-6 h-6 text-emerald-400" />,
    title: "Complex Advisory",
    description: "Automates nexus studies, maps P&L, and handles complex K-1s.",
    color: "group-hover:shadow-emerald-500/10",
    border: "hover:border-emerald-500/50",
    gridClass: "col-span-12 md:col-span-7 h-[300px]"
  }
];

const Features = () => {
  return (
    <section className="py-24 px-6 bg-linear-to-b from-slate-950 via-gray-950 to-slate-950 text-white">
      <div className="max-w-6xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            Everything You Wish <br />
            <span className="text-slate-400">Tax Software Could Do</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-12 gap-4">
          {cards.map((card, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -5 }}
              className={`group relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/50 p-8 transition-all duration-300 ${card.border} ${card.gridClass} flex flex-col justify-between`}
            >
              {/* Micro-interaction: Background Glow on Hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity bg-radial from-white/20 to-transparent pointer-events-none" />
              
              <div className="relative z-10">
                <div className="mb-4 inline-flex items-center justify-center rounded-xl bg-slate-800/50 p-3 ring-1 ring-slate-700 group-hover:ring-current transition-all">
                  {card.icon}
                </div>
                <h3 className="text-2xl font-semibold mb-2">{card.title}</h3>
                <p className="text-slate-400 leading-relaxed max-w-70">
                  {card.description}
                </p>
              </div>

              <div className="relative z-10 flex items-center justify-between mt-4">
                <div className="flex items-center gap-1 text-sm font-medium text-slate-500 group-hover:text-white transition-colors cursor-pointer">
                  Learn more <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </div>
                {/* Decorative element for bento feel */}
                <div className="h-12 w-12 rounded-full border border-slate-800 group-hover:border-slate-700 transition-colors flex items-center justify-center">
                   <div className="h-1.5 w-1.5 rounded-full bg-slate-700 group-hover:bg-current" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;