import React, { useEffect, useRef } from 'react';
import { motion, useMotionValue, useTransform, animate, useInView } from 'motion/react';
import { taxQuestions } from '../data/constants';

const Counter = ({ value, direction = "up" }: { value: number; direction?: "up" | "down" }) => {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (inView) {
      animate(count, value, { duration: 2, ease: "easeOut" });
    }
  }, [inView, value, count]);
  return <motion.span ref={ref}>{rounded}</motion.span>;
};

const Stats: React.FC = () => {
  const timeSavedValue = useMotionValue(0);
  const revenueValue = useMotionValue(0);
  const satisfactionValue = useMotionValue(0);

  const timeSavedDisplay = useTransform(timeSavedValue, v => Math.round(v));
  const revenueDisplay = useTransform(revenueValue, v => Math.round(v));
  const satisfactionDisplay = useTransform(satisfactionValue, v => Math.round(v));

  const handleHover = () => {
    animate(timeSavedValue, 4, { duration: 1.5, ease: "easeOut" });
    animate(revenueValue, 2, { duration: 1.5, ease: "easeOut" });
    animate(satisfactionValue, 95, { duration: 1.5, ease: "easeOut" });
  };

  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) handleHover();
  }, [isInView]);

  return (
    <section className="py-20 px-6 relative bg-slate-950">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          onMouseEnter={handleHover}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-3xl p-12 transition-colors hover:border-slate-700"
        >
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-12 text-center text-white">
            Cut research and preparation hours with AI-driven automation.
          </h2>

          <div className="grid md:grid-cols-2 gap-8 mb-20">
            <div className="text-left">
              <p className="text-slate-400 text-lg leading-relaxed">
                One reliable layer for <span className="text-slate-200 font-semibold">authoritative answers</span>, <span className="text-slate-200 font-semibold">automated intake and extraction</span>, and <span className="text-slate-200 font-semibold">streamlined prep</span> to help your firm cut busy-season grind.
              </p>
            </div>

            <div className="relative">
              <div className="flex flex-wrap gap-3">
                {taxQuestions.map((question, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.05 }}
                    className="px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-full text-sm text-slate-300 hover:bg-slate-700 hover:text-white transition-colors cursor-default"
                  >
                    {question}
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div className="group">
              <div className="text-5xl font-bold text-transparent bg-linear-to-r from-slate-200 to-slate-500 bg-clip-text mb-2">
                <motion.span>{timeSavedDisplay}</motion.span>+ hrs
              </div>
              <p className="text-slate-500 text-sm font-medium uppercase tracking-widest">Time saved</p>
            </div>

            <div className="group">
              <div className="text-5xl font-bold text-transparent bg-linear-to-r from-pink-400 to-pink-600 bg-clip-text mb-2">
                <motion.span>{revenueDisplay}</motion.span>X
              </div>
              <p className="text-slate-500 text-sm font-medium uppercase tracking-widest">Advisory Revenue</p>
            </div>

            <div className="group">
              <div className="text-5xl font-bold text-transparent bg-linear-to-r from-slate-200 to-slate-500 bg-clip-text mb-2">
                <motion.span>{satisfactionDisplay}</motion.span>%+
              </div>
              <p className="text-slate-500 text-sm font-medium uppercase tracking-widest">Client Satisfaction</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Stats;