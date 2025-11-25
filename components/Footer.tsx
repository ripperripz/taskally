import React from 'react';
import { Logo } from './Logo';
import { ArrowRight, Send } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-navy-950 dark:bg-navy-950 text-white pt-32 pb-8 rounded-t-[3rem] relative overflow-hidden border-t border-white/5 dark:border-white/10">
      {/* Background Logo Effect - Always white/inverted for dark bg */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-[30%] opacity-[0.03] pointer-events-none select-none">
        <Logo className="w-[120vw] h-auto" dark={true} />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Main CTA Section */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-24 gap-12">
          <div className="max-w-2xl">
            <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-[0.9] mb-8">
              Reclaim your <br />
              <span className="text-teal-400 font-serif italic">focus today.</span>
            </h2>
            <p className="text-navy-50/60 text-lg md:text-xl max-w-md">
              Join 2,000+ founders who have automated their busywork. Start your free 14-day trial.
            </p>
          </div>

          <div className="w-full max-w-md">
            <form className="relative" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full h-16 pl-6 pr-20 bg-white/5 border border-white/10 rounded-full text-white placeholder:text-white/30 focus:outline-none focus:border-teal-500/50 focus:bg-white/10 transition-all"
              />
              <button className="absolute right-2 top-2 h-12 w-12 bg-teal-500 rounded-full flex items-center justify-center text-navy-900 hover:scale-105 transition-transform">
                <ArrowRight size={20} />
              </button>
            </form>
            <p className="mt-4 text-xs text-white/30">
              No credit card required. Cancel anytime.
            </p>
          </div>
        </div>

        <div className="h-px w-full bg-white/10 mb-16" />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-20">
          <div>
            <Logo className="h-8 mb-6" dark={true} />
            <div className="flex gap-4">
              {/* Social placeholders */}
              <div className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 transition-colors cursor-pointer" />
              <div className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 transition-colors cursor-pointer" />
              <div className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 transition-colors cursor-pointer" />
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold tracking-widest uppercase text-teal-500 mb-6">Product</h4>
            <ul className="space-y-4 text-sm text-navy-50/60">
              <li><a href="#" className="hover:text-white transition-colors">How it Works</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Capabilities</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Enterprise</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold tracking-widest uppercase text-teal-500 mb-6">Company</h4>
            <ul className="space-y-4 text-sm text-navy-50/60">
              <li><a href="#" className="hover:text-white transition-colors">Manifesto</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Press</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold tracking-widest uppercase text-teal-500 mb-6">Legal</h4>
            <ul className="space-y-4 text-sm text-navy-50/60">
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Security</a></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center text-xs text-white/20">
          <p>© 2025 TaskAlly Inc. San Francisco, CA.</p>
          <p className="mt-2 md:mt-0">Designed with obsession.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;