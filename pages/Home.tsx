import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence, useMotionValue, useMotionTemplate, useSpring } from 'framer-motion';
import { ArrowRight, MessageSquare, Calendar, Lock, Zap, CheckCircle2, Mail, Clock, MoreHorizontal, Sparkles, Fingerprint, Play, RotateCw } from 'lucide-react';
import { DoodleArrow, DoodleScribble, StickerBadge, Floating3D } from '../components/AbstractVisuals';
import { StaggerText, FadeIn } from '../components/Animations';

// --- Bento Grid Components ---

const BentoCard: React.FC<{ 
  children: React.ReactNode, 
  className?: string, 
  title?: string, 
  icon?: React.ReactNode,
  dark?: boolean,
  label?: string
}> = ({ children, className = "", title, icon, dark = false, label }) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  // 3D Tilt Logic
  const rotateX = useTransform(mouseY, [0, 600], [2, -2]); // Adjust bounds as needed for card size
  const rotateY = useTransform(mouseX, [0, 600], [-2, 2]);
  
  // Smooth out rotation
  const smoothRotateX = useSpring(rotateX, { stiffness: 150, damping: 20 });
  const smoothRotateY = useSpring(rotateY, { stiffness: 150, damping: 20 });

  const handleMouseMove = ({ currentTarget, clientX, clientY }: React.MouseEvent) => {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  };
  
  const handleMouseLeave = () => {
    mouseX.set(300); // Reset to centerish
    mouseY.set(300);
  };

  // If "dark" prop is explicitly passed for specific cards (like Security), keep them dark.
  // Otherwise, adapt to system dark mode.
  const isAlwaysDark = dark;

  return (
    <motion.div 
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial="initial"
      whileHover="hover"
      viewport={{ once: true }}
      style={{ 
        rotateX: smoothRotateX, 
        rotateY: smoothRotateY,
        transformStyle: "preserve-3d" 
      }}
      className={`group relative p-8 md:p-10 rounded-[2.5rem] overflow-hidden flex flex-col h-full border transition-colors duration-500 ${
        isAlwaysDark 
          ? 'bg-navy-900 border-navy-800 text-white shadow-2xl shadow-navy-950/50' 
          : 'bg-white/60 dark:bg-navy-900/60 backdrop-blur-xl border-white/60 dark:border-white/10 text-navy-900 dark:text-white shadow-xl shadow-navy-900/5 dark:shadow-black/20 hover:border-white/80 dark:hover:border-white/20'
      } ${className}`}
    >
      {/* Spotlight Effect */}
      <motion.div
        className="pointer-events-none absolute -inset-px opacity-0 transition duration-300 group-hover:opacity-100 z-0"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              650px circle at ${mouseX}px ${mouseY}px,
              ${isAlwaysDark ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.4)'},
              transparent 80%
            )
          `,
        }}
      />
      
      {/* Background Texture for Light Mode Cards in Dark Mode */}
      {!isAlwaysDark && <div className="absolute inset-0 bg-sand-50/30 dark:bg-navy-950/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />}

      <div className="relative z-10 flex flex-col h-full pointer-events-none" style={{ transform: "translateZ(20px)" }}>
        <div className="flex justify-between items-start mb-6">
          {icon && (
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-transform duration-500 group-hover:scale-110 ${
              isAlwaysDark 
              ? 'bg-white/10 text-teal-300 ring-1 ring-white/10' 
              : 'bg-white dark:bg-navy-800 border border-sand-200 dark:border-navy-700 text-teal-600 dark:text-teal-400 shadow-sm'
            }`}>
              {icon}
            </div>
          )}
          {label && (
             <span className={`text-[10px] font-bold uppercase tracking-widest py-1.5 px-3 rounded-full ${
               isAlwaysDark 
               ? 'bg-white/10 text-white/60' 
               : 'bg-navy-900/5 dark:bg-white/10 text-navy-900/40 dark:text-white/60'
             }`}>
               {label}
             </span>
          )}
        </div>
        
        {title && <h3 className={`text-2xl font-bold mb-4 tracking-tight ${isAlwaysDark ? 'text-white' : 'text-navy-900 dark:text-white'}`}>{title}</h3>}
        
        <div className="flex-grow relative pointer-events-auto">
          {children}
        </div>
      </div>
    </motion.div>
  );
};

// --- Advanced Simulations ---

const SimulatedInbox = () => {
  const [phase, setPhase] = useState(0);

  const runSimulation = async () => {
    if (phase !== 0 && phase !== 4) return;
    setPhase(0); 
    await new Promise(r => setTimeout(r, 100));
    setPhase(1);
    await new Promise(r => setTimeout(r, 1500));
    setPhase(2);
    await new Promise(r => setTimeout(r, 2000));
    setPhase(3);
    await new Promise(r => setTimeout(r, 2000));
    setPhase(4);
  };

  useEffect(() => {
    setTimeout(runSimulation, 1000);
  }, []);

  return (
    <div className="w-full bg-white dark:bg-navy-950 rounded-xl border border-sand-200 dark:border-navy-800 overflow-hidden shadow-sm relative h-48 flex flex-col transition-colors duration-500">
      <div className="h-8 border-b border-sand-100 dark:border-navy-800 flex items-center px-3 gap-1.5 bg-sand-50/50 dark:bg-navy-900/50 justify-between">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-sand-300 dark:bg-navy-700" />
          <div className="w-2.5 h-2.5 rounded-full bg-sand-300 dark:bg-navy-700" />
        </div>
        <div className="text-[10px] text-center text-navy-300 dark:text-navy-500 font-bold uppercase tracking-wide">
          TaskAlly Ops
        </div>
        <div className="w-4" /> 
      </div>

      <div className="p-3 space-y-3 relative flex-1">
        <div className="opacity-30 blur-[1px] space-y-3 pointer-events-none grayscale">
          <div className="flex items-center gap-3">
             <div className="w-8 h-8 rounded-full bg-navy-100 dark:bg-navy-800" />
             <div className="h-2 w-24 bg-navy-100 dark:bg-navy-800 rounded" />
          </div>
          <div className="flex items-center gap-3">
             <div className="w-8 h-8 rounded-full bg-navy-100 dark:bg-navy-800" />
             <div className="h-2 w-32 bg-navy-100 dark:bg-navy-800 rounded" />
          </div>
        </div>

        <AnimatePresence mode='wait'>
          {phase >= 1 && phase < 4 && (
            <motion.div 
              key="active-card"
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 100, opacity: 0, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="absolute top-3 left-3 right-3 bg-white dark:bg-navy-900 border border-teal-100 dark:border-navy-700 shadow-lg shadow-teal-900/5 dark:shadow-black/30 rounded-lg p-3 z-10"
            >
              <div className="flex justify-between items-start mb-2">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-100 to-blue-200 dark:from-blue-900 dark:to-blue-800 flex items-center justify-center text-blue-700 dark:text-blue-200 font-bold text-xs">
                    JD
                  </div>
                  <div>
                    <div className="h-2.5 w-24 bg-navy-900/10 dark:bg-white/10 rounded mb-1" />
                    <div className="h-2 w-16 bg-navy-900/5 dark:bg-white/5 rounded" />
                  </div>
                </div>
                <div className="text-[10px] font-bold text-navy-300 dark:text-navy-500">Now</div>
              </div>
              
              <div className="flex items-center gap-2 mt-2 bg-sand-50 dark:bg-navy-950/50 rounded-md p-1.5">
                <div className={`w-4 h-4 rounded-full flex items-center justify-center ${phase === 2 ? 'bg-amber-100 text-amber-600 dark:bg-amber-900 dark:text-amber-300' : phase === 3 ? 'bg-teal-100 text-teal-600 dark:bg-teal-900 dark:text-teal-300' : 'bg-gray-100 dark:bg-gray-800'}`}>
                  {phase === 2 && <MoreHorizontal size={10} className="animate-pulse" />}
                  {phase === 3 && <Sparkles size={10} />}
                </div>
                <span className="text-[10px] font-medium text-navy-600 dark:text-navy-300">
                  {phase === 1 && "New thread detected..."}
                  {phase === 2 && "Analyzing intent..."}
                  {phase === 3 && "Drafting reply & Archiving"}
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {phase === 4 && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex items-center justify-center bg-white/80 dark:bg-navy-950/80 backdrop-blur-sm z-20 flex-col gap-2"
            >
              <div className="flex flex-col items-center text-teal-600 dark:text-teal-400">
                <CheckCircle2 size={32} />
                <span className="text-xs font-bold uppercase tracking-widest mt-2">Inbox Zero</span>
              </div>
              <button 
                onClick={runSimulation}
                className="mt-2 px-4 py-1.5 bg-navy-900 dark:bg-white text-white dark:text-navy-900 text-[10px] font-bold uppercase tracking-widest rounded-full hover:bg-navy-800 dark:hover:bg-sand-200 transition-colors flex items-center gap-2"
              >
                <RotateCw size={10} /> Replay
              </button>
            </motion.div>
          )}
        </AnimatePresence>
        
        {(phase === 0) && (
           <div className="absolute inset-0 flex items-center justify-center z-30">
             <button 
               onClick={runSimulation}
               className="px-5 py-2 bg-teal-500 text-white shadow-lg shadow-teal-500/30 rounded-full font-bold text-xs uppercase tracking-wider hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
             >
               <Play size={10} fill="currentColor" /> Run Autopilot
             </button>
           </div>
        )}
      </div>
    </div>
  );
};

const SimulatedCalendar = () => {
  const [optimized, setOptimized] = useState(false);

  const toggleOptimization = () => setOptimized(prev => !prev);

  useEffect(() => {
    const interval = setInterval(() => {
      setOptimized(prev => !prev);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-full relative rounded-xl bg-sand-50/50 dark:bg-navy-950/50 border border-sand-100 dark:border-navy-800 overflow-hidden flex flex-col transition-colors duration-500">
       <div className="absolute top-2 right-2 z-30">
          <button 
            onClick={toggleOptimization}
            className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border transition-all shadow-sm ${optimized ? 'bg-teal-500 text-white border-teal-500' : 'bg-white dark:bg-navy-900 text-navy-900 dark:text-white border-sand-200 dark:border-navy-700 hover:border-teal-500'}`}
          >
            {optimized ? 'Reset' : 'Optimize'}
          </button>
       </div>

       <div className="flex flex-1">
        <div className="w-12 border-r border-sand-200/50 dark:border-navy-700/50 flex flex-col justify-between py-4 items-center text-[10px] text-navy-400 dark:text-navy-500 font-medium bg-white/40 dark:bg-navy-900/40">
          <span>9 AM</span>
          <span>10 AM</span>
          <span>11 AM</span>
          <span>12 PM</span>
          <span>1 PM</span>
        </div>

        <div className="flex-1 relative p-2">
          <div className="absolute inset-0 opacity-10 pointer-events-none" 
              style={{ backgroundImage: 'linear-gradient(currentColor 1px, transparent 1px)', backgroundSize: '100% 25%' }} 
          />
          
          <div className="absolute top-[5%] left-2 right-2 h-[20%] bg-white dark:bg-navy-800 border border-navy-100 dark:border-navy-700 rounded-md shadow-sm p-2 flex items-center gap-2 transition-colors duration-500">
            <div className="w-1 h-full bg-blue-400 rounded-full" />
            <div className="h-2 w-12 bg-navy-100 dark:bg-navy-600 rounded" />
          </div>

          <motion.div 
            animate={{ 
              top: optimized ? "27%" : "40%", 
              backgroundColor: optimized ? "#ffffff" : "#ffffff", 
            }}
            transition={{ duration: 1.5, type: "spring" }}
            className={`absolute left-2 right-2 h-[20%] border rounded-md shadow-sm p-2 flex items-center gap-2 z-10 transition-colors duration-500 ${optimized ? 'bg-white dark:bg-navy-800 border-teal-400 dark:border-teal-600' : 'bg-white dark:bg-navy-800 border-sand-200 dark:border-navy-700'}`}
          >
            <motion.div 
              animate={{ backgroundColor: optimized ? "#008080" : "#9CA3AF" }}
              className="w-1 h-full rounded-full" 
            />
            <div className="h-2 w-20 bg-navy-100 dark:bg-navy-600 rounded" />
            {optimized && (
              <motion.span 
                initial={{ opacity: 0, x: -10 }} 
                animate={{ opacity: 1, x: 0 }}
                className="ml-auto text-[9px] font-bold text-teal-600 dark:text-teal-400 uppercase bg-teal-50 dark:bg-teal-900/50 px-1.5 py-0.5 rounded"
              >
                Optimized
              </motion.span>
            )}
          </motion.div>

          <motion.div 
            animate={{ top: optimized ? "49%" : "75%" }}
            transition={{ duration: 1.5, type: "spring", delay: 0.1 }}
            className="absolute left-2 right-2 h-[20%] bg-white dark:bg-navy-800 border border-navy-100 dark:border-navy-700 rounded-md shadow-sm p-2 flex items-center gap-2 transition-colors duration-500"
          >
            <div className="w-1 h-full bg-purple-400 rounded-full" />
            <div className="h-2 w-16 bg-navy-100 dark:bg-navy-600 rounded" />
          </motion.div>

          <AnimatePresence>
            {optimized && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="absolute bottom-4 right-4 bg-navy-900 dark:bg-teal-600 text-white text-[10px] font-bold px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1.5 z-20"
              >
                <Clock size={10} className="text-teal-400 dark:text-white" />
                2.5 hrs Saved
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

// --- Main Page Component ---

const TaskTicker: React.FC = () => {
  const [tasks, setTasks] = React.useState([
    { id: 1, text: "Meeting rescheduled w/ Sarah", time: "Just now", type: 'calendar' },
    { id: 2, text: "Inbox reached zero (42 archived)", time: "2m ago", type: 'inbox' },
    { id: 3, text: "Q3 Report draft generated", time: "5m ago", type: 'doc' },
    { id: 4, text: "Flight to NYC confirmed", time: "12m ago", type: 'travel' },
    { id: 5, text: "Client invoice sent (#4021)", time: "18m ago", type: 'finance' },
  ]);

  const removeTask = (id: number) => {
    setTasks(current => current.filter(t => t.id !== id));
  };

  React.useEffect(() => {
    const interval = setInterval(() => {
      setTasks(current => {
        if (current.length >= 5) {
           const [first, ...rest] = current;
           return [...rest, { ...first, id: Date.now() }];
        }
        const baseTasks = [
          { text: "Server metrics analyzed", type: 'doc' },
          { text: "Weekly standup scheduled", type: 'calendar' },
          { text: "Spam filter updated", type: 'inbox' },
          { text: "Lunch order placed", type: 'finance' }
        ];
        const randomTask = baseTasks[Math.floor(Math.random() * baseTasks.length)];
        return [...current, { id: Date.now(), text: randomTask.text, time: "Just now", type: randomTask.type as any }];
      });
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative h-[420px] w-full max-w-md perspective-1000 mx-auto lg:mx-0">
      <div className="absolute inset-0 bg-gradient-to-b from-white/0 dark:from-navy-950/0 via-white/0 dark:via-navy-950/0 to-white/80 dark:to-navy-950/80 z-20 pointer-events-none rounded-b-3xl" />
      
      <AnimatePresence mode='popLayout'>
        {tasks.map((task, index) => {
          if (index > 4) return null;
          return (
            <motion.div
              key={task.id}
              layout
              initial={{ opacity: 0, y: 50, scale: 0.8, rotateX: -20 }}
              animate={{ 
                opacity: 1 - index * 0.15, 
                y: index * 75, 
                scale: 1 - index * 0.05, 
                zIndex: 10 - index,
                rotateX: index * 2
              }}
              exit={{ opacity: 0, scale: 0.5, x: 100, transition: { duration: 0.2 } }}
              transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
              onClick={() => removeTask(task.id)}
              className="absolute top-0 left-0 right-0 h-20 bg-white/90 dark:bg-navy-900/90 backdrop-blur-xl border border-white/80 dark:border-white/10 rounded-2xl px-5 flex items-center gap-4 shadow-xl shadow-navy-900/5 dark:shadow-black/20 cursor-pointer hover:bg-white dark:hover:bg-navy-800 group transition-colors"
              style={{ transformOrigin: "center top" }}
            >
               <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-colors group-hover:scale-110 ${
                 task.type === 'calendar' ? 'bg-purple-100 text-purple-600 dark:bg-purple-900/50 dark:text-purple-300' :
                 task.type === 'inbox' ? 'bg-teal-100 text-teal-600 dark:bg-teal-900/50 dark:text-teal-300' :
                 task.type === 'finance' ? 'bg-green-100 text-green-600 dark:bg-green-900/50 dark:text-green-300' :
                 'bg-blue-100 text-blue-600 dark:bg-blue-900/50 dark:text-blue-300'
               }`}>
                 {task.type === 'calendar' && <Calendar size={18} strokeWidth={2.5} />}
                 {task.type === 'inbox' && <CheckCircle2 size={18} strokeWidth={2.5} />}
                 {task.type === 'doc' && <Zap size={18} strokeWidth={2.5} />}
                 {(task.type === 'travel' || task.type === 'finance') && <Mail size={18} strokeWidth={2.5} />}
               </div>
               
               <div className="flex-1 min-w-0">
                 <p className="text-sm font-bold text-navy-900 dark:text-white truncate group-hover:text-teal-700 dark:group-hover:text-teal-400 transition-colors">{task.text}</p>
                 <p className="text-xs text-navy-400 dark:text-navy-400 font-medium flex items-center gap-1 mt-0.5">
                    <Clock size={10} /> {task.time}
                 </p>
               </div>

               <div className="opacity-0 group-hover:opacity-100 transition-opacity text-teal-500 dark:text-teal-400">
                 <CheckCircle2 size={20} />
               </div>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
};

const Home: React.FC = () => {
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 1000], [0, 200]);
  const heroOpacity = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <div className="relative w-full overflow-hidden">
      {/* Hero Section */}
      <section className="relative z-10 min-h-[90vh] flex flex-col justify-center px-6 md:px-12 pt-32 pb-20">
        <motion.div style={{ y: heroY, opacity: heroOpacity }} className="max-w-[90rem] mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Content */}
          <div className="lg:col-span-7 relative z-10">
             <FadeIn delay={0.1} viewportTrigger={false}>
              <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/60 dark:bg-navy-900/60 border border-white/60 dark:border-white/10 backdrop-blur-md mb-8 shadow-sm">
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-600 dark:bg-teal-400"></span>
                </span>
                <span className="text-xs font-bold tracking-widest uppercase text-navy-900 dark:text-white">Operational Intelligence v2.0</span>
              </div>
            </FadeIn>

            <h1 className="text-6xl md:text-8xl xl:text-9xl font-bold tracking-tighter text-navy-900 dark:text-white mb-10 leading-[0.92] -ml-1">
              <StaggerText className="pb-1" viewportTrigger={false}>The Invisible</StaggerText> <br />
              <div className="flex flex-wrap items-baseline gap-x-4 md:gap-x-8">
                <StaggerText delay={0.15} className="font-serif italic font-light text-teal-800 dark:text-teal-400 pb-1" viewportTrigger={false}>Operations</StaggerText>
                <StaggerText delay={0.3} className="text-navy-900 dark:text-white pb-1" viewportTrigger={false}>Layer.</StaggerText>
              </div>
            </h1>

            <FadeIn delay={0.5} className="max-w-xl mb-10" viewportTrigger={false}>
              <p className="text-xl md:text-2xl text-navy-800/70 dark:text-navy-200/70 font-medium leading-relaxed text-balance">
                We run the background so you can run the business. 
                <span className="text-navy-900 dark:text-white font-semibold"> No logins. No dashboards. Just done.</span>
              </p>
            </FadeIn>

            <FadeIn delay={0.7} className="flex flex-col sm:flex-row gap-6 items-start sm:items-center" viewportTrigger={false}>
              <button className="group relative h-16 px-10 bg-navy-900 dark:bg-white text-white dark:text-navy-900 rounded-full overflow-hidden transition-all hover:scale-105 hover:shadow-2xl hover:shadow-navy-900/20 active:scale-95">
                <div className="absolute inset-0 bg-teal-600 dark:bg-teal-400 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[0.16,1,0.3,1]" />
                <span className="relative z-10 flex items-center gap-3 font-semibold text-lg">
                  Start Your Trial
                  <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                </span>
              </button>
              
              <div className="flex items-center gap-4 text-sm font-medium text-navy-600 dark:text-navy-300">
                <div className="flex -space-x-2">
                   {[1,2,3].map(i => (
                     <div key={i} className="w-8 h-8 rounded-full bg-gray-200 dark:bg-navy-800 border-2 border-white dark:border-navy-950 flex items-center justify-center text-[10px] overflow-hidden">
                        <div className={`w-full h-full bg-gradient-to-br ${i === 1 ? 'from-blue-200 to-blue-400' : i === 2 ? 'from-teal-200 to-teal-400' : 'from-purple-200 to-purple-400'}`} />
                     </div>
                   ))}
                </div>
                <div className="flex flex-col leading-tight">
                  <span className="font-bold text-navy-900 dark:text-white">2,000+ Founders</span>
                  <span className="text-navy-400 dark:text-navy-500 text-xs">Trust TaskAlly daily</span>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Right Visual (Ticker) */}
          <div className="hidden lg:block lg:col-span-5 relative h-full min-h-[500px] flex items-center justify-center perspective-1000">
             
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] bg-gradient-to-b from-teal-50/0 via-teal-100/30 dark:via-teal-900/20 to-teal-50/0 rounded-full blur-3xl opacity-60 pointer-events-none" />
             
             <Floating3D className="-top-8 right-8 z-0" delay={0}>
                <div className="w-20 h-20 bg-gradient-to-br from-teal-300 to-navy-900 rounded-2xl opacity-10 dark:opacity-20 blur-xl transform rotate-12" />
             </Floating3D>

             <Floating3D className="bottom-24 -left-8 z-30" delay={1.5}>
                <StickerBadge rotate={-10}>Automagic ✨</StickerBadge>
             </Floating3D>

             <div className="absolute top-4 right-12 text-teal-500/60 z-20">
               <DoodleArrow className="w-20 h-20 transform rotate-[30deg]" />
             </div>

             <div className="relative z-10 w-full max-w-md">
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                  className="mb-8 flex items-center justify-between px-2"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse shadow-[0_0_8px_rgba(239,68,68,0.6)]" />
                    <span className="text-navy-900/60 dark:text-white/60 text-xs font-bold uppercase tracking-widest">Live Activity Stream</span>
                  </div>
                </motion.div>

                <motion.div
                   initial={{ opacity: 0, scale: 0.95, rotateY: 10 }}
                   animate={{ opacity: 1, scale: 1, rotateY: -5 }}
                   transition={{ delay: 1, duration: 1.5, ease: "easeOut" }}
                   className="transform-style-3d"
                >
                  <TaskTicker />
                </motion.div>
             </div>
          </div>
        </motion.div>
      </section>

      {/* Philosophy Section */}
      <section className="relative z-10 py-32 md:py-48 bg-white/40 dark:bg-navy-900/40 backdrop-blur-sm border-t border-white/20 dark:border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-16">
            <div className="md:col-span-4">
              <FadeIn>
                <h2 className="text-xs font-bold tracking-widest uppercase text-teal-600 dark:text-teal-400 mb-6">The Philosophy</h2>
                <div className="h-px w-12 bg-teal-600 dark:bg-teal-400 mb-6" />
                <p className="text-sm font-medium text-navy-900/40 dark:text-white/40 uppercase tracking-widest">
                  Est. 2024 — San Francisco
                </p>
              </FadeIn>
            </div>
            <div className="md:col-span-8">
              <FadeIn delay={0.2}>
                <p className="text-4xl md:text-5xl lg:text-6xl leading-[1.1] font-medium text-navy-900 dark:text-white mb-16">
                  Business software is noisy. <br/>
                  <span className="font-serif italic text-navy-400 dark:text-navy-500">We are the antidote.</span>
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-lg text-navy-800/70 dark:text-navy-200/70 leading-relaxed font-medium">
                  <p>
                    TaskAlly connects to your email, calendar, and phone. It negotiates appointments, drafts replies, and organizes files.
                  </p>
                  <p>
                    It doesn't ask for your attention. It creates it. By handling the mundane with surgical precision, we give you back the luxury of focus.
                  </p>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* Complete Autonomy Section (Bento Grid) */}
      <section className="relative z-10 py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <FadeIn className="mb-24 relative">
             <div className="absolute -top-12 -left-4 text-teal-400/30 -z-10 rotate-12">
               <DoodleScribble className="w-64" />
             </div>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-navy-900 dark:text-white">
              Complete Autonomy
            </h2>
            <p className="mt-6 text-xl text-navy-600 dark:text-navy-300">The first AI you never have to log in to use.</p>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-6 auto-rows-[minmax(400px,auto)]">
            
            <BentoCard className="md:col-span-2 md:row-span-1" title="Zero-Touch Inbox" icon={<MessageSquare />} label="Comms">
              <p className="text-navy-700/80 dark:text-navy-200/80 mb-8 max-w-md leading-relaxed relative z-10">
                We triage, draft, and file. You only see what requires your unique human judgment. 
              </p>
              <div className="mt-auto relative z-20">
                <SimulatedInbox />
              </div>
            </BentoCard>

            <BentoCard className="md:col-span-1 md:row-span-1" dark title="Bank-Grade Privacy" icon={<Lock />} label="Security">
               <div className="absolute top-0 right-0 p-8 opacity-20 pointer-events-none">
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                    className="w-48 h-48 border border-dashed border-teal-500 rounded-full flex items-center justify-center"
                  >
                    <div className="w-32 h-32 border border-teal-500/50 rounded-full" />
                  </motion.div>
               </div>
               
               <p className="text-navy-100/70 text-sm leading-relaxed mb-8 relative z-10">
                 Ephemeral processing. Zero-retention policy for sensitive data. SOC2 Type II Compliant.
               </p>
               <div className="mt-auto flex justify-end relative">
                  <Fingerprint className="w-24 h-24 text-teal-400 opacity-20 relative z-10" strokeWidth={0.5} />
                  <div className="absolute inset-0 bg-teal-500/10 blur-2xl" />
                  {[...Array(5)].map((_,i) => (
                    <motion.div 
                      key={i}
                      className="absolute bottom-4 right-8 w-1 h-1 bg-teal-400 rounded-full"
                      animate={{ y: -60, x: (i-2)*10, opacity: [1,0] }}
                      transition={{ repeat: Infinity, duration: 1.5, delay: i * 0.2 }}
                    />
                  ))}
               </div>
            </BentoCard>

            <BentoCard className="md:col-span-1 md:row-span-1" title="Calendar Tetris" icon={<Calendar />} label="Scheduling">
               <p className="text-navy-700/80 dark:text-navy-200/80 mb-6 relative z-10">
                 We negotiate times with external parties so you never have to send a link again.
               </p>
               <div className="mt-auto h-40 relative z-20">
                 <SimulatedCalendar />
               </div>
            </BentoCard>

            <BentoCard className="md:col-span-2 md:row-span-1 relative overflow-hidden flex flex-col justify-center items-center text-center !bg-transparent !border-none !shadow-none group">
               <div className="absolute inset-0 bg-gradient-to-r from-teal-50/50 dark:from-navy-800/50 to-white/30 dark:to-navy-900/30 rounded-[2rem] border border-white/40 dark:border-white/10 transition-colors group-hover:bg-white/40 dark:group-hover:bg-navy-800/40" />
               
               <div className="absolute inset-0 bg-teal-400/10 blur-3xl rounded-full scale-50 group-hover:scale-75 transition-transform duration-700" />
               
               <div className="relative z-10 p-10 max-w-lg mx-auto pointer-events-none">
                 <div className="w-16 h-16 rounded-full bg-white/50 dark:bg-navy-800/50 backdrop-blur-md flex items-center justify-center mx-auto mb-8 shadow-sm text-teal-600 dark:text-teal-400">
                    <Zap size={28} fill="currentColor" />
                 </div>
                 <h3 className="text-4xl md:text-5xl font-serif italic text-navy-900 dark:text-white mb-6 leading-tight">"It feels like magic."</h3>
                 <p className="text-navy-600 dark:text-navy-300 font-bold uppercase tracking-widest text-xs">Client Whispering Engine</p>
               </div>
            </BentoCard>
          </div>
        </div>
      </section>

      {/* Stats / Proof */}
      <section className="py-32 border-t border-navy-900/5 dark:border-white/5 bg-white/30 dark:bg-navy-900/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center divide-x divide-navy-900/5 dark:divide-white/5">
            {[
              { label: 'Hours Saved/Wk', value: '15+' },
              { label: 'Response Time', value: '< 2m' },
              { label: 'Accuracy Rate', value: '99.9%' },
              { label: 'Setup Time', value: '60s' },
            ].map((stat, i) => (
              <FadeIn key={i} delay={i * 0.1} className="px-4">
                <div className="text-4xl md:text-6xl font-bold text-navy-900 dark:text-white mb-2 tracking-tighter">{stat.value}</div>
                <div className="text-xs font-bold uppercase tracking-widest text-teal-600 dark:text-teal-400">{stat.label}</div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
      
      <div className="h-20" />
    </div>
  );
};

export default Home;