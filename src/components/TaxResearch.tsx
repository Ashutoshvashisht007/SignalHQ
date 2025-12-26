import { useRef } from "react";
import { useScroll, useTransform, motion } from "motion/react";
import { Check } from "lucide-react";

const featureData = [
  {
    tag: "Tax Research",
    title: "Instant, reliable answers.",
    description: "Clear, citable answers backed by laws and court rulings.",
    benefits: ["Direct IRS citations & references", "Federal & SALT coverage"],
    image: "/img1.avif",
    accent: "from-purple-500 to-indigo-600",
    btnTitle: "Book a Demo",
    color: '#0f172a' // slate-900
  },
  {
    tag: "Neural AI",
    title: "Client Data in One Place.",
    description: "Centralized. Searchable. Always current.",
    benefits: ["AI document intake & extraction", "360° client overview"],
    image: "/img2.avif",
    accent: "from-blue-500 to-cyan-600",
    btnTitle: "Book a Demo",
    color: '#1e293b' // slate-800
  },
  {
    tag: "Advisory",
    title: "Strategy That Pays Off.",
    description: "Deliver proactive advice without the manual grind.",
    benefits: ["Nexus study", "Advisory-ready reporting"],
    image: "/img3.avif",
    accent: "from-emerald-500 to-teal-600",
    btnTitle: "Coming Soon",
    color: '#0f172a'
  },
  {
    tag: "Preparation",
    title: "First Pass Returns? Done.",
    description: "Cut prep time by 70%.",
    benefits: ["AI reclassification", "Works with existing tool stack"],
    image: "/img4.avif",
    accent: "from-orange-500 to-red-600",
    btnTitle: "Coming Soon",
    color: '#1e293b'
  },
];

const FeatureCard = ({ i, feature, progress, range, targetScale }: any) => {
  const container = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start end', 'start start']
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [1.8, 1]);
  const scale = useTransform(progress, range, [1, targetScale]);

  return (
    <div ref={container} className="h-screen flex items-center justify-center sticky top-0">
      <motion.div
        style={{
          backgroundColor: feature.color,
          scale,
          top: `calc(-5vh + ${i * 20}px)` 
        }}
        className="relative h-100 sm:h-120 overflow-hidden w-full max-w-5xl flex flex-col p-4 sm:p-12 rounded-[25px] origin-top border border-white/10 shadow-2xl"
      >
        <h2 className="text-center text-xl sm:text-3xl font-bold mb-2 sm:mb-10">{feature.title}</h2>
        
        <div className="flex h-full gap-3 sm:gap-12">
          <div className="w-[40%] relative top-[5%] sm:top-[10%] space-y-2 sm:space-y-6">
            <p className="text-slate-300 text-[16px] sm:text-lg leading-relaxed">
              <span className="text-2xl sm:text-4xl font-serif mr-1">{feature.description.charAt(0)}</span>
              {feature.description.slice(1)}
            </p>
            
            <div className="space-y-3">
               {feature.benefits.map((b: string, idx: number) => (
                <div key={idx} className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-slate-400" />
                  <span className="text-sm text-slate-400 underline decoration-slate-700 cursor-pointer hover:text-white transition-colors">
                    {b}
                  </span>
                </div>
              ))}
            </div>

            <button className={`mt-4 px-6 py-3 bg-linear-to-r ${feature.accent} rounded-lg text-sm font-bold`}>
              {feature.btnTitle}
            </button>
          </div>

          <div className="relative w-[60%] h-full rounded-[25px] overflow-hidden">
            <motion.div 
              style={{ scale: imageScale }}
              className="w-full h-full overflow-hidden"
            >
              <img
                src={feature.image}
                alt={feature.tag}
                className="w-full h-[80%] object-contain"
              />
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const StackedFeatures = () => {
  const container = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start start', 'end end']
  });

  return (
    <main ref={container} className="relative bg-slate-950 px-2 sm:px-0">
      {featureData.map((project, i) => {
        const targetScale = 1 - ((featureData.length - i) * 0.02);
        return (
          <FeatureCard 
            key={`p_${i}`} 
            i={i} 
            feature={project} 
            progress={scrollYProgress} 
            range={[i * 0.25, 1]} 
            targetScale={targetScale}
          />
        );
      })}
    </main>
  );
};

export default StackedFeatures;
