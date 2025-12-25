import { useRef } from "react";
import { motion, useMotionValueEvent, useScroll } from "motion/react"; // Use framer-motion or motion/react consistently
import { Check } from "lucide-react";

const featureData = [
  {
    tag: "Tax Research",
    title: "Instant, reliable answers to your tax questions.",
    description: "Clear, citable answers backed by laws and court rulings.",
    benefits: ["Direct IRS citations & references", "Federal & SALT coverage"],
    image: "/img1.avif",
    accent: "from-purple-500 to-indigo-600",
    btnTitle: "Book a Demo",
    color: 'red'
  },
  {
    tag: "Neural AI",
    title: "Client Data in One Place.",
    description: "Centralized. Searchable. Always current.",
    benefits: ["AI document intake & extraction", "360° client overview"],
    image: "/img2.avif",
    accent: "from-blue-500 to-cyan-600",
    btnTitle: "Book a Demo",
    color: "blue"
  },
  {
    tag: "Advisory",
    title: "Strategy That Pays Off.",
    description: "Deliver proactive advice without the manual grind.",
    benefits: ["Nexus study", "Advisory-ready reporting"],
    image: "/img3.avif",
    accent: "from-emerald-500 to-teal-600",
    btnTitle: "Coming Soon",
    color: 'green'
  },
  {
    tag: "Preparation",
    title: "First Pass Returns? Already Done.",
    description: "Cut prep time by 70%.",
    benefits: ["AI reclassification", "Works with existing tool stack"],
    image: "/img4.avif",
    accent: "from-orange-500 to-red-600",
    btnTitle: "Coming Soon",
    color: 'purple'
  },
];

const FeatureCard = ({ feature }: any) => {

  return (
  <div className="flex items-center justify-center p-4 pointer-events-none">
    <div className="pointer-events-auto max-w-6xl h-full w-full grid md:grid-cols-2 gap-12 items-center bg-slate-900 border border-slate-800 p-8 md:p-12 rounded-[2.5rem] shadow-2xl backdrop-blur-xl ring-1 ring-white/10">

      <div className="order-2 md:order-1">
        <span className={`inline-block px-3 py-1 rounded-full bg-linear-to-r ${feature.accent} text-white text-xs font-bold uppercase tracking-widest mb-6`}>
          {feature.tag}
        </span>

        <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white tracking-tight leading-tight">
          {feature.title}
        </h2>

        <p className="text-slate-400 text-lg mb-8 leading-relaxed">
          {feature.description}
        </p>

        <div className="grid grid-cols-1 gap-4 mb-10">
          {feature.benefits.map((b: string, i: number) => (
            <div key={i} className="flex items-center gap-3 group">
              <div className={`w-6 h-6 rounded-full bg-linear-to-br ${feature.accent} flex items-center justify-center transition-transform group-hover:scale-110`}>
                <Check className="w-3.5 h-3.5 text-white" />
              </div>
              <p className="text-slate-200 font-medium">{b}</p>
            </div>
          ))}
        </div>

        <button className={`px-8 py-4 bg-linear-to-r ${feature.accent} text-white rounded-xl font-bold hover:shadow-lg hover:shadow-indigo-500/20 transition-all active:scale-95`}>
          {feature.btnTitle}
        </button>
      </div>

      {/* Image Side */}
      <div className="order-1 md:order-2 relative aspect-square md:aspect-video shadow-2xl group">
        <img
          src={feature.image}
          alt={feature.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-linear-to-t from-slate-950/40 to-transparent" />
      </div>
    </div>
  </div>
  );
};

const StackedFeatures = () => {
  return (
    <section className="max-w-6xl mx-auto bg-slate-950">
      <div className="h-full w-full">
        {featureData.map((feature, i) => (
          <FeatureCard
            key={i}
            feature={feature}
          />
        ))}
      </div>
    </section>
  );
};

export default StackedFeatures;

