import { Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-linear-to-b from-slate-950 via-gray-950 to-slate-950 text-white pt-24 pb-12 px-6 border-t border-slate-900">
      <div className="max-w-6xl mx-auto">
        
        <div className="mb-20">
          <h3 className="text-xl font-semibold mb-6">Subscribe to Tax Newsletter</h3>
          <div className="flex flex-col sm:flex-row sm:gap-0 gap-3 max-w-md group">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="bg-white text-slate-900 px-6 py-3 rounded-l-xl sm:rounded-l-2xl outline-hidden w-full transition-all focus:ring-2 focus:ring-slate-400"
            />
            <button className="bg-slate-800 hover:bg-slate-700 text-white px-8 py-3 rounded-r-xl sm:rounded-r-2xl font-medium transition-colors border-l border-slate-700 sm:border-l-0">
              Subscribe
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-20">
          <div className="md:col-span-4">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 text-purple-500">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>
              </div>
              <span className="text-2xl font-bold tracking-tight">SignalsHQ</span>
            </div>
            <p className="text-slate-400 text-lg mb-6 max-w-xs leading-relaxed">
              Smart Automation Built for Scaling Tax Firms.
            </p>
            <div className="flex items-center gap-4 text-slate-500">
              <span className="text-sm font-medium">Contact</span>
              <a href="#" className="hover:text-white transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
          <div className="md:col-span-2">
            <h4 className="font-semibold mb-6 text-slate-300">Product</h4>
            <ul className="space-y-4 text-slate-400">
              <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Use Case</a></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="font-semibold mb-6 text-slate-300">Resources</h4>
            <ul className="space-y-4 text-slate-400">
              <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Knowledge Hub</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Security</a></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="font-semibold mb-6 text-slate-300">Company</h4>
            <ul className="space-y-4 text-slate-400">
              <li><a href="#" className="hover:text-white transition-colors">Privacy policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms conditions</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact us</a></li>
            </ul>
          </div>
          <div className="md:col-span-2 flex justify-start md:justify-end">
            <div className="w-24 h-24 relative group cursor-pointer">
              <div className="absolute inset-0 bg-teal-500/20 rounded-full blur-xl group-hover:bg-teal-500/30 transition-all"></div>
              <div className="relative bg-slate-900 border-2 border-slate-800 rounded-full w-full h-full flex flex-col items-center justify-center p-2 text-center overflow-hidden">
                <span className="text-[10px] font-bold text-slate-500">SOC 2</span>
                <div className="w-8 h-8 my-1 text-teal-400">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                </div>
                <span className="text-[8px] leading-tight text-slate-500 uppercase font-semibold">Monitored on Scrut</span>
              </div>
            </div>
          </div>

        </div>
        <div className="pt-8 border-t border-slate-900 flex flex-col items-center gap-4">
          <p className="text-slate-500 text-sm">
            © 2025 SignalsHQ, Inc. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;