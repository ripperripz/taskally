import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, Calendar, FileText, Phone, ArrowRight, Zap, CheckCircle2, Link as LinkIcon, Layers, Shield, Cpu, Activity, Server, Database, Globe } from 'lucide-react';
import { FadeIn, StaggerText } from '../components/Animations';
import { Floating3D, WireframeCube, WireframeGlobe } from '../components/AbstractVisuals';

// --- Micro-Simulations ---

const LiveInboxTriage = () => {
  return (
    <div className="w-full h-full bg-white dark:bg-gradient-to-b dark:from-navy-800 dark:to-navy-950 rounded-xl shadow-sm border border-sand-200 dark:border-white/10 overflow-hidden flex flex-col relative transition-all duration-500">
      <div className="bg-sand-50/50 dark:bg-white/5 border-b border-sand-100 dark:border-white/5 p-2 flex justify-between items-center backdrop-blur-md">
        <div className="flex gap-1.5">
           <div className="w-2 h-2 rounded-full bg-red-300/80" />
           <div className="w-2 h-2 rounded-full bg-amber-300/80" />
           <div className="w-2 h-2 rounded-full bg-green-300/80" />
        </div>
        <div className="text-[9px] font-bold uppercase text-navy-300 dark:text-navy-400 tracking-wider">Live Triage</div>
      </div>
      <div className="p-3 space-y-3 relative">
        <motion.div 
          initial={{ opacity: 1, x: 0, height: "auto" }}
          animate={{ opacity: 0, x: 50, height: 0, marginBottom: 0 }}
          transition={{ duration: 0.5, delay: 2, ease: "anticipate" }}
          className="bg-white dark:bg-white/5 border border-sand-100 dark:border-white/5 p-2.5 rounded-lg shadow-sm flex items-center gap-3"
        >
          <div className="w-8 h-8 rounded-full bg-navy-50 dark:bg-white/10 flex-shrink-0" />
          <div className="flex-1 space-y-1">
             <div className="h-1.5 w-12 bg-navy-100 dark:bg-white/20 rounded" />
             <div className="h-1.5 w-full bg-navy-50 dark:bg-white/5 rounded" />
          </div>
          <motion.div 
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="px-1.5 py-0.5 bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300 text-[8px] font-bold uppercase rounded border border-green-200 dark:border-green-500/30"
          >
            Archive
          </motion.div>
        </motion.div>

        <motion.div 
          layout
          className="bg-white dark:bg-navy-800/80 border border-teal-100 dark:border-teal-500/30 shadow-lg shadow-teal-500/5 p-2.5 rounded-lg flex items-center gap-3 relative overflow-hidden"
        >
          <motion.div 
            className="absolute top-0 bottom-0 w-1 bg-teal-400/30 z-10 blur-sm"
            animate={{ left: ["-10%", "120%"] }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          />
          
          <div className="w-8 h-8 rounded-full bg-teal-50 dark:bg-teal-500/20 flex-shrink-0 flex items-center justify-center text-[10px] font-bold text-teal-700 dark:text-teal-300">JS</div>
          <div className="flex-1 space-y-1">
             <div className="h-1.5 w-20 bg-navy-900/20 dark:bg-white/30 rounded" />
             <div className="h-1.5 w-3/4 bg-navy-900/10 dark:bg-white/10 rounded" />
          </div>
          <motion.div 
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="px-1.5 py-0.5 bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300 text-[8px] font-bold uppercase rounded border border-teal-200 dark:border-teal-500/30"
          >
            Drafting...
          </motion.div>
        </motion.div>

        {[1, 2].map((i) => (
          <motion.div 
            key={i}
            layout
            className="bg-sand-50/50 dark:bg-white/5 border border-sand-100 dark:border-white/5 p-2.5 rounded-lg flex items-center gap-3 opacity-60 grayscale"
          >
            <div className="w-8 h-8 rounded-full bg-sand-200 dark:bg-white/10 flex-shrink-0" />
            <div className="flex-1 space-y-1">
               <div className="h-1.5 w-16 bg-sand-300 dark:bg-white/20 rounded" />
               <div className="h-1.5 w-2/3 bg-sand-200 dark:bg-white/5 rounded" />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

const SmartScheduler = () => {
  return (
    <div className="w-full h-full bg-white dark:bg-navy-900 rounded-xl shadow-sm border border-sand-200 dark:border-navy-800 overflow-hidden relative transition-colors duration-500">
      <div className="absolute inset-0 bg-gradient-to-br from-transparent to-sand-50/50 dark:to-navy-950/50 pointer-events-none" />
      
      <div className="absolute inset-0 grid grid-cols-5 divide-x divide-sand-100 dark:divide-white/5">
         {[...Array(5)].map((_, i) => (
           <div key={i} className="h-full relative">
             {[...Array(6)].map((_, j) => (
                <div key={j} className="absolute w-full h-px bg-sand-100 dark:bg-white/5" style={{ top: `${(j+1)*16}%` }} />
             ))}
           </div>
         ))}
      </div>

      <div className="absolute inset-0 p-4">
        <motion.div 
           className="absolute top-[20%] left-[10%] w-[15%] h-[15%] bg-blue-100/80 dark:bg-blue-500/20 border border-blue-200 dark:border-blue-500/50 rounded-md backdrop-blur-sm"
           initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
        />
        <motion.div 
           className="absolute top-[50%] left-[40%] w-[15%] h-[25%] bg-blue-100/80 dark:bg-blue-500/20 border border-blue-200 dark:border-blue-500/50 rounded-md backdrop-blur-sm"
           initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}
        />
      </div>

      <div className="absolute inset-0 p-4">
        <motion.div 
           className="absolute top-[30%] left-[30%] w-[15%] h-[20%] bg-red-100/50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/30 rounded-md border-dashed"
           initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}
        />
        <motion.div 
           className="absolute top-[60%] left-[60%] w-[15%] h-[15%] bg-red-100/50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/30 rounded-md border-dashed"
           initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}
        />
      </div>

      <motion.div 
        className="absolute top-[35%] left-[55%] w-[18%] h-[15%] bg-teal-500 dark:bg-teal-600 text-white rounded-lg shadow-lg z-10 flex flex-col items-center justify-center border-2 border-white dark:border-navy-800 scale-0"
        animate={{ scale: 1 }}
        transition={{ type: "spring", delay: 2.5 }}
      >
        <span className="text-[8px] font-bold uppercase tracking-wider">Perfect</span>
        <span className="text-[10px] font-bold">2:00 PM</span>
      </motion.div>

      <div className="absolute bottom-3 left-3 right-3 bg-white/90 dark:bg-navy-800/90 backdrop-blur border border-sand-200 dark:border-white/10 p-2 rounded-lg flex items-center justify-between shadow-sm">
        <div className="text-[9px] font-medium text-navy-500 dark:text-navy-200">Comparing schedules...</div>
        <motion.div animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity, ease: "linear" }}>
           <Layers size={10} className="text-teal-600 dark:text-teal-400" />
        </motion.div>
      </div>
    </div>
  );
};

const DocScanner = () => {
  return (
    <div className="w-full h-full bg-sand-50 dark:bg-navy-950 rounded-xl p-4 flex items-center justify-center relative overflow-hidden transition-colors duration-500">
      {/* Background Grid for Dark Mode context */}
      <div className="absolute inset-0 opacity-0 dark:opacity-20" 
           style={{ backgroundImage: 'radial-gradient(#4A6599 1px, transparent 1px)', backgroundSize: '20px 20px' }} />

      <div className="w-3/4 h-[85%] bg-white dark:bg-navy-900 shadow-md dark:shadow-2xl border border-sand-200 dark:border-white/10 rounded-sm p-4 relative group transition-colors duration-500">
        <div className="space-y-3 opacity-40 blur-[0.5px]">
          <div className="h-3 w-1/3 bg-navy-900 dark:bg-white/80 rounded-sm mb-6" />
          <div className="h-1.5 w-full bg-navy-800 dark:bg-white/40 rounded-sm" />
          <div className="h-1.5 w-full bg-navy-800 dark:bg-white/40 rounded-sm" />
          <div className="h-1.5 w-2/3 bg-navy-800 dark:bg-white/40 rounded-sm" />
          <div className="h-8 w-full bg-sand-100 dark:bg-white/5 rounded-sm mt-4 border border-transparent dark:border-white/5" />
          <div className="h-1.5 w-full bg-navy-800 dark:bg-white/40 rounded-sm mt-4" />
          <div className="h-1.5 w-1/2 bg-navy-800 dark:bg-white/40 rounded-sm" />
        </div>

        <motion.div 
          className="absolute left-0 right-0 h-0.5 bg-teal-500 shadow-[0_0_15px_rgba(20,184,166,0.8)] z-10"
          animate={{ top: ["0%", "100%", "0%"] }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        />

        <motion.div 
          className="absolute top-[20%] -right-8 bg-navy-900 dark:bg-teal-500 text-white text-[8px] font-bold px-2 py-1 rounded shadow-lg border border-white/10"
          animate={{ x: [10, 0], opacity: [0, 1] }}
          transition={{ delay: 0.8, duration: 0.5 }}
        >
          $4,250.00
        </motion.div>

        <motion.div 
          className="absolute bottom-[30%] -left-6 bg-navy-900 dark:bg-teal-500 text-white text-[8px] font-bold px-2 py-1 rounded shadow-lg border border-white/10"
          animate={{ x: [-10, 0], opacity: [0, 1] }}
          transition={{ delay: 2.2, duration: 0.5 }}
        >
          Net-30
        </motion.div>
      </div>
    </div>
  );
};

const VoiceWaveform = () => {
  return (
    <div className="flex flex-col items-center justify-center h-full gap-6 bg-gradient-to-br from-navy-900 to-navy-800 dark:from-navy-950 dark:to-navy-900 rounded-xl relative overflow-hidden border border-transparent dark:border-white/5">
      <div className="flex items-center gap-1.5 h-16">
        {[...Array(9)].map((_, i) => (
          <motion.div
            key={i}
            className="w-2 bg-teal-400 dark:bg-teal-500 rounded-full shadow-[0_0_10px_rgba(45,212,191,0.5)]"
            animate={{ 
              height: [16, Math.random() * 40 + 20, 16],
              opacity: [0.5, 1, 0.5]
            }}
            transition={{ 
              duration: 0.6, 
              repeat: Infinity, 
              delay: i * 0.1,
              ease: "easeInOut" 
            }}
          />
        ))}
      </div>
      
      <div className="bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full flex items-center gap-3 shadow-lg">
         <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
         <span className="text-xs font-mono text-teal-50">00:42 • AI Receptionist</span>
      </div>

      <div className="absolute inset-0 bg-teal-500/10 blur-3xl pointer-events-none" />
    </div>
  );
};

// --- Hero Visual ---

const EngineVisual = () => {
  return (
    <div className="relative w-full h-[500px] md:h-[600px] flex items-center justify-center perspective-1000">
       <div className="absolute inset-0 bg-gradient-to-tr from-teal-500/5 via-transparent to-navy-900/5 dark:to-white/5 rounded-full blur-3xl" />
       
       <div className="relative z-10 w-64 h-64 md:w-80 md:h-80">
          <WireframeGlobe className="w-full h-full text-navy-900/10 dark:text-white/10" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-24 h-24 bg-white/80 dark:bg-navy-900/80 backdrop-blur-xl rounded-full shadow-2xl shadow-teal-500/20 flex items-center justify-center border border-white dark:border-white/10 z-20">
               <Cpu size={40} className="text-teal-600 dark:text-teal-400" strokeWidth={1.5} />
            </div>
          </div>
          
          {[0, 120, 240].map((deg, i) => (
            <motion.div
              key={i}
              className="absolute top-1/2 left-1/2 w-full h-full"
              style={{ x: "-50%", y: "-50%" }}
              animate={{ rotate: 360 }}
              transition={{ duration: 25 + i*5, repeat: Infinity, ease: "linear" }}
            >
               <div className="absolute -top-8 left-1/2 -translate-x-1/2" style={{ transform: `rotate(-${deg}deg)` }}>
                  <motion.div 
                    animate={{ rotate: -360 }} // Counter-rotate to keep icon upright
                    transition={{ duration: 25 + i*5, repeat: Infinity, ease: "linear" }}
                    className="w-12 h-12 bg-white dark:bg-navy-800 rounded-xl shadow-lg border border-sand-200 dark:border-navy-700 flex items-center justify-center text-navy-600 dark:text-white hover:scale-110 hover:text-teal-600 dark:hover:text-teal-400 hover:border-teal-200 transition-all cursor-default"
                  >
                     {i === 0 && <MessageSquare size={20} />}
                     {i === 1 && <Calendar size={20} />}
                     {i === 2 && <Database size={20} />}
                  </motion.div>
               </div>
            </motion.div>
          ))}
          
           <motion.div 
             className="absolute inset-8 border border-dashed border-navy-900/20 dark:border-white/20 rounded-full"
             animate={{ rotate: -360 }}
             transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
           />
       </div>

       <Floating3D className="top-[15%] left-[5%] z-20" delay={0}>
          <div className="bg-white/90 dark:bg-navy-900/90 backdrop-blur border border-white/50 dark:border-white/10 p-4 rounded-2xl shadow-xl shadow-navy-900/5 dark:shadow-black/20 w-48 hover:scale-105 transition-transform">
             <div className="flex items-center gap-2 mb-2 text-[10px] font-bold uppercase text-navy-400 dark:text-navy-500 tracking-wider">
               <Activity size={12} className="text-teal-500" /> Latency
             </div>
             <div className="text-3xl font-bold text-navy-900 dark:text-white font-mono tracking-tighter">14ms</div>
             <div className="text-[10px] text-navy-400 mt-1">Global average response</div>
          </div>
       </Floating3D>

       <Floating3D className="bottom-[20%] right-[0%] z-20" delay={1.5}>
          <div className="bg-white/90 dark:bg-navy-900/90 backdrop-blur border border-white/50 dark:border-white/10 p-4 rounded-2xl shadow-xl shadow-navy-900/5 dark:shadow-black/20 w-52 hover:scale-105 transition-transform">
             <div className="flex items-center gap-2 mb-2 text-[10px] font-bold uppercase text-navy-400 dark:text-navy-500 tracking-wider">
               <Server size={12} className="text-purple-500" /> Status
             </div>
             <div className="flex items-center gap-2">
               <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
               </span>
               <span className="text-lg font-bold text-navy-900 dark:text-white">All Systems Go</span>
             </div>
             <div className="w-full bg-sand-200 dark:bg-navy-700 h-1 rounded-full mt-3 overflow-hidden">
                <div className="bg-green-500 h-full w-[98%]" />
             </div>
          </div>
       </Floating3D>
       
       <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20 text-teal-300 dark:text-teal-700">
          <line x1="20%" y1="20%" x2="50%" y2="50%" stroke="currentColor" strokeDasharray="4 4" />
          <line x1="80%" y1="80%" x2="50%" y2="50%" stroke="currentColor" strokeDasharray="4 4" />
       </svg>
    </div>
  )
}

// --- Main Components ---

const FeatureSection: React.FC<{
  title: string;
  description: string;
  icon: React.ReactNode;
  align: 'left' | 'right';
  children?: React.ReactNode;
  index: number;
}> = ({ title, description, icon, align, children, index }) => {
  return (
    <section className="min-h-[70vh] flex items-center py-32 relative z-10 group border-b border-navy-900/5 dark:border-white/5 last:border-0">
      <div className="max-w-7xl mx-auto px-6 w-full">
        <div className={`flex flex-col lg:flex-row items-center gap-16 lg:gap-24 ${align === 'right' ? 'lg:flex-row-reverse' : ''}`}>
          
          <div className="flex-1 w-full lg:w-1/2">
            <FadeIn delay={0.2}>
              <div className="w-16 h-16 rounded-2xl bg-white dark:bg-navy-800/50 border border-sand-200 dark:border-white/10 flex items-center justify-center text-teal-600 dark:text-teal-400 mb-8 shadow-sm group-hover:scale-110 transition-transform duration-500">
                {icon}
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-navy-900 dark:text-white mb-6 tracking-tight text-balance">
                {title}
              </h2>
              <p className="text-xl text-navy-800/70 dark:text-navy-100/80 leading-relaxed font-medium mb-8 text-balance">
                {description}
              </p>
              
              <ul className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <li key={i} className="flex items-center gap-3 text-navy-900 dark:text-sand-100 font-medium group/item">
                    <div className="w-6 h-6 rounded-full bg-teal-100 dark:bg-teal-900/50 flex items-center justify-center text-teal-700 dark:text-teal-400 transition-colors group-hover/item:bg-teal-500 group-hover/item:text-white">
                      <Zap size={12} fill="currentColor" />
                    </div>
                    <span className="group-hover/item:translate-x-1 transition-transform">
                      {index === 0 && i === 1 ? "Sentiment analysis & prioritization" : 
                       index === 0 && i === 2 ? "Drafts replies in your tone" :
                       index === 0 ? "Archives spam & low-priority" :
                       index === 1 && i === 1 ? "Negotiates times with guests" :
                       index === 1 && i === 2 ? "Resolves conflicts automatically" :
                       index === 1 ? "Prepares meeting briefs" :
                       index === 2 && i === 1 ? "Summarizes long threads/PDFs" :
                       index === 2 && i === 2 ? "Generates reports from raw data" :
                       index === 2 ? "Organizes files into folders" :
                       index === 3 && i === 1 ? "Screens spam calls instantly" :
                       index === 3 && i === 2 ? "Books appointments via voice" :
                       "Natural human-like voice"}
                    </span>
                  </li>
                ))}
              </ul>
            </FadeIn>
          </div>

          <div className="flex-1 w-full lg:w-1/2 perspective-1000">
             <FadeIn delay={0.4} className="relative aspect-square md:aspect-[4/3] bg-white/80 dark:bg-navy-900/80 backdrop-blur-md rounded-[2.5rem] border border-white/60 dark:border-white/10 shadow-2xl shadow-navy-900/5 dark:shadow-black/20 overflow-hidden flex items-center justify-center transform transition-transform duration-700 hover:rotate-y-1 hover:scale-[1.02]">
                <div className="absolute inset-0 bg-sand-50/50 dark:bg-navy-950/50" />
                <div className="relative z-10 w-full h-full p-6 md:p-10">
                   {children}
                </div>
             </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
};

const IntegrationsMarquee = () => {
  const tools = ["Gmail", "Outlook", "Slack", "Zoom", "Notion", "Salesforce", "HubSpot", "Linear", "Intercom", "Asana", "Trello", "Quickbooks", "Stripe", "Calendly"];
  
  return (
    <div className="py-32 border-y border-navy-900/5 dark:border-white/5 bg-white/30 dark:bg-navy-900/30 backdrop-blur-sm overflow-hidden">
      <div className="text-center mb-10">
        <h3 className="text-xs font-bold uppercase tracking-widest text-navy-400 dark:text-white/30">Works with your ecosystem</h3>
      </div>
      <div className="relative flex overflow-x-hidden group">
        <motion.div 
          className="flex space-x-16 animate-marquee whitespace-nowrap py-4"
          animate={{ x: [0, -1000] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        >
          {[...tools, ...tools, ...tools].map((tool, i) => (
            <span key={i} className="text-3xl md:text-5xl font-bold text-navy-200 dark:text-white/10 uppercase tracking-tighter hover:text-teal-600 dark:hover:text-teal-400 transition-colors cursor-default select-none">
              {tool}
            </span>
          ))}
        </motion.div>
        
        <div className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-sand-100 dark:from-navy-950 to-transparent z-10" />
        <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-sand-100 dark:from-navy-950 to-transparent z-10" />
      </div>
    </div>
  );
};

const Services: React.FC = () => {
  return (
    <div className="relative w-full overflow-hidden pt-20">
      {/* Hero Header */}
      <section className="relative z-10 min-h-[85vh] flex items-center justify-center">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          <div className="order-2 lg:order-1">
            <FadeIn viewportTrigger={false}>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 dark:bg-teal-900/30 border border-teal-100 dark:border-teal-800 mb-8 cursor-default hover:bg-teal-100 dark:hover:bg-teal-900/50 transition-colors">
                <span className="w-2 h-2 rounded-full bg-teal-500 animate-pulse" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-teal-700 dark:text-teal-400">System Status: Online</span>
              </div>
              
              <h1 className="text-5xl md:text-7xl xl:text-8xl font-bold tracking-tighter text-navy-900 dark:text-white mb-10 leading-[0.92] -ml-1">
                <StaggerText className="pb-1" viewportTrigger={false}>The Engine</StaggerText> <br />
                <StaggerText delay={0.15} className="font-serif italic text-teal-700 dark:text-teal-400 font-light pb-1" viewportTrigger={false}>Under the Hood.</StaggerText>
              </h1>
              
              <p className="text-xl md:text-2xl text-navy-600 dark:text-navy-200 max-w-lg leading-relaxed mb-10 text-balance">
                TaskAlly isn't just a chatbot. It's a comprehensive operations layer that hooks into your existing tools to perform complex work autonomously.
              </p>

              <div className="flex items-center gap-8">
                 <button className="h-14 px-8 bg-navy-900 dark:bg-white text-white dark:text-navy-900 rounded-full font-bold text-sm hover:bg-teal-600 dark:hover:bg-sand-200 transition-colors shadow-lg hover:shadow-xl hover:shadow-teal-500/20 active:scale-95">
                   Explore Capabilities
                 </button>
                 <div className="flex items-center gap-2 text-navy-500 dark:text-navy-400 text-sm font-medium">
                   <Globe size={16} /> Global CDN
                 </div>
              </div>
            </FadeIn>
          </div>

          <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
             <EngineVisual />
          </div>

        </div>
      </section>

      <div className="relative bg-gradient-to-b from-transparent via-white/40 dark:via-navy-900/40 to-transparent">
        <FeatureSection 
          index={0}
          title="Zero-Touch Inbox" 
          description="Your email is no longer a to-do list. We triage incoming messages, draft responses for your approval, and file away the noise."
          icon={<MessageSquare strokeWidth={1.5} />}
          align="left"
        >
          <LiveInboxTriage />
        </FeatureSection>

        <FeatureSection 
          index={1}
          title="Autonomous Scheduling" 
          description="Stop playing email ping-pong. TaskAlly negotiates times with external parties, handles reschedules, and ensures your calendar has breathing room."
          icon={<Calendar strokeWidth={1.5} />}
          align="right"
        >
          <SmartScheduler />
        </FeatureSection>

        <FeatureSection 
          index={2}
          title="Document Intelligence" 
          description="Contracts, invoices, and reports are automatically processed. We extract the key data, update your CRM, and file the document in the right folder."
          icon={<FileText strokeWidth={1.5} />}
          align="left"
        >
          <DocScanner />
        </FeatureSection>

        <FeatureSection 
          index={3}
          title="Voice & Phone Reception" 
          description="Optional add-on. A human-sounding AI receptionist that handles inbound calls, books appointments, and filters spam callers."
          icon={<Phone strokeWidth={1.5} />}
          align="right"
        >
          <VoiceWaveform />
        </FeatureSection>
      </div>
      
      <IntegrationsMarquee />

      <section className="py-32 text-center relative z-10">
        <FadeIn>
           <h3 className="text-4xl md:text-5xl font-bold text-navy-900 dark:text-white mb-8 tracking-tight text-balance">Ready to automate your operations?</h3>
           <p className="text-navy-600 dark:text-navy-300 mb-12 max-w-xl mx-auto text-lg">
             Join 2,000+ founders reclaiming their focus today.
           </p>
           <button className="px-10 py-5 bg-navy-900 dark:bg-white text-white dark:text-navy-900 rounded-full font-bold text-lg hover:bg-teal-600 dark:hover:bg-sand-200 transition-colors inline-flex items-center gap-3 group shadow-xl hover:shadow-2xl hover:shadow-navy-900/20 transform hover:-translate-y-1">
             Start 14-Day Trial
             <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
           </button>
        </FadeIn>
      </section>
    </div>
  );
};

export default Services;