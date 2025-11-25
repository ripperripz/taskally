import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Mail, MapPin } from 'lucide-react';
import { StaggerText, FadeIn } from '../components/Animations';
import { Floating3D } from '../components/AbstractVisuals';

const Contact: React.FC = () => {
  return (
    <div className="relative min-h-screen pt-32 pb-20 flex flex-col justify-center">
      <Floating3D className="top-40 right-[40%] hidden lg:block z-0 pointer-events-none opacity-50">
        <div className="w-16 h-16 bg-teal-100 dark:bg-teal-900/50 rounded-2xl rotate-12 flex items-center justify-center text-teal-600 dark:text-teal-400">
           <Mail size={32} />
        </div>
      </Floating3D>

      <div className="max-w-7xl mx-auto px-6 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-5xl md:text-7xl xl:text-8xl font-bold tracking-tighter text-navy-900 dark:text-white mb-8 leading-[0.92] -ml-1">
                <StaggerText className="pb-1" viewportTrigger={false}>Let's</StaggerText> <br/>
                <StaggerText delay={0.15} className="font-serif italic font-light text-teal-700 dark:text-teal-400 pb-1" viewportTrigger={false}>Talk.</StaggerText>
              </h1>
              <p className="text-xl text-navy-600 dark:text-navy-300 mb-12 max-w-md">
                Interested in enterprise plans or have a specific question? We're here to help.
              </p>
              
              <div className="space-y-8">
                <div className="flex items-start gap-4 group cursor-pointer">
                  <div className="w-12 h-12 rounded-full bg-white dark:bg-navy-800 border border-sand-200 dark:border-navy-700 flex items-center justify-center text-teal-600 dark:text-teal-400 group-hover:scale-110 group-hover:bg-teal-50 dark:group-hover:bg-teal-900/30 transition-all duration-300">
                    <Mail size={20} />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-widest text-navy-400 dark:text-navy-500 mb-1 group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">Email us</h3>
                    <a href="mailto:hello@taskally.ai" className="text-xl font-medium text-navy-900 dark:text-white hover:text-teal-600 dark:hover:text-teal-400 transition-colors">
                      hello@taskally.ai
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 group cursor-pointer">
                  <div className="w-12 h-12 rounded-full bg-white dark:bg-navy-800 border border-sand-200 dark:border-navy-700 flex items-center justify-center text-teal-600 dark:text-teal-400 group-hover:scale-110 group-hover:bg-teal-50 dark:group-hover:bg-teal-900/30 transition-all duration-300">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-widest text-navy-400 dark:text-navy-500 mb-1 group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">Visit us</h3>
                    <p className="text-xl font-medium text-navy-900 dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
                      548 Market St<br/> San Francisco, CA 94104
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-20">
                 <h4 className="text-xs font-bold uppercase tracking-widest text-navy-400 dark:text-navy-500 mb-6">Socials</h4>
                 <div className="flex gap-6">
                    {['Twitter', 'LinkedIn', 'Instagram'].map(social => (
                      <a key={social} href="#" className="text-navy-900 dark:text-white font-medium hover:text-teal-600 dark:hover:text-teal-400 transition-colors flex items-center gap-1 group">
                        {social}
                        <ArrowUpRight size={14} className="group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
                      </a>
                    ))}
                 </div>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-white dark:bg-navy-900 rounded-[2.5rem] p-8 md:p-12 shadow-2xl shadow-navy-900/5 dark:shadow-black/20 border border-white/60 dark:border-white/5 hover:shadow-navy-900/10 transition-shadow duration-500"
          >
             <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
               <div className="space-y-1">
                 <label className="text-xs font-bold uppercase tracking-widest text-navy-400 dark:text-navy-500 ml-4">Your Name</label>
                 <input 
                   type="text" 
                   placeholder="Jane Doe" 
                   className="w-full bg-sand-50 dark:bg-navy-900 border border-sand-200 dark:border-navy-800 rounded-2xl px-6 py-4 text-navy-900 dark:text-white placeholder:text-navy-300 dark:placeholder:text-navy-500 focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500 transition-all hover:bg-white dark:hover:bg-navy-950"
                 />
               </div>
               
               <div className="space-y-1">
                 <label className="text-xs font-bold uppercase tracking-widest text-navy-400 dark:text-navy-500 ml-4">Email Address</label>
                 <input 
                   type="email" 
                   placeholder="jane@company.com" 
                   className="w-full bg-sand-50 dark:bg-navy-900 border border-sand-200 dark:border-navy-800 rounded-2xl px-6 py-4 text-navy-900 dark:text-white placeholder:text-navy-300 dark:placeholder:text-navy-500 focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500 transition-all hover:bg-white dark:hover:bg-navy-950"
                 />
               </div>

               <div className="space-y-1">
                 <label className="text-xs font-bold uppercase tracking-widest text-navy-400 dark:text-navy-500 ml-4">Topic</label>
                 <div className="relative">
                   <select className="w-full bg-sand-50 dark:bg-navy-900 border border-sand-200 dark:border-navy-800 rounded-2xl px-6 py-4 text-navy-900 dark:text-white focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500 transition-all appearance-none hover:bg-white dark:hover:bg-navy-950 cursor-pointer">
                     <option>General Inquiry</option>
                     <option>Enterprise Sales</option>
                     <option>Partnership</option>
                     <option>Support</option>
                   </select>
                   <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-navy-400 dark:text-navy-500">
                     <ArrowUpRight size={16} className="rotate-45" />
                   </div>
                 </div>
               </div>

               <div className="space-y-1">
                 <label className="text-xs font-bold uppercase tracking-widest text-navy-400 dark:text-navy-500 ml-4">Message</label>
                 <textarea 
                   rows={4}
                   placeholder="Tell us about your needs..." 
                   className="w-full bg-sand-50 dark:bg-navy-900 border border-sand-200 dark:border-navy-800 rounded-2xl px-6 py-4 text-navy-900 dark:text-white placeholder:text-navy-300 dark:placeholder:text-navy-500 focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500 transition-all resize-none hover:bg-white dark:hover:bg-navy-950"
                 />
               </div>

               <button className="w-full bg-navy-900 dark:bg-white text-white dark:text-navy-900 font-bold py-5 rounded-2xl hover:bg-teal-600 dark:hover:bg-sand-200 transition-colors shadow-lg shadow-navy-900/20 mt-4 active:scale-[0.98] transform duration-150">
                 Send Message
               </button>
             </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;