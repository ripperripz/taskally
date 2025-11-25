import React from 'react';
import { motion } from 'framer-motion';

// --- Primitive Components ---

export const GradientOrb: React.FC<{ 
  className?: string, 
  size?: string, 
  variant?: 'primary' | 'accent' | 'subtle' | 'warm'
}> = ({ className, size = "w-96 h-96", variant = 'primary' }) => {
  
  const getGradient = () => {
    switch(variant) {
      case 'accent': return 'bg-gradient-to-tr from-teal-400/20 via-teal-600/5 to-transparent';
      case 'subtle': return 'bg-gradient-to-bl from-navy-900/5 via-blue-900/5 to-transparent';
      case 'warm': return 'bg-gradient-to-br from-purple-500/10 via-amber-500/5 to-transparent';
      default: return 'bg-gradient-to-r from-teal-500/15 via-navy-900/5 to-transparent';
    }
  };

  return (
    <div className={`absolute rounded-full pointer-events-none mix-blend-multiply blur-[80px] ${size} ${getGradient()} ${className}`} />
  );
};

export const MeshGrid: React.FC = () => (
  <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.03] dark:opacity-[0.05]" 
    style={{
      backgroundImage: `radial-gradient(currentColor 1px, transparent 1px)`,
      backgroundSize: '40px 40px',
      maskImage: 'linear-gradient(to bottom, rgba(0,0,0,1), rgba(0,0,0,0))'
    }}
  />
);

// --- 3D & Sketch Elements ---

export const WireframeGlobe: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <div className={`pointer-events-none opacity-[0.05] dark:opacity-[0.08] ${className}`}>
      <motion.svg 
        viewBox="0 0 200 200" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="0.5"
        className="w-full h-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
      >
        <circle cx="100" cy="100" r="90" />
        <ellipse cx="100" cy="100" rx="90" ry="30" transform="rotate(0 100 100)" />
        <ellipse cx="100" cy="100" rx="90" ry="30" transform="rotate(45 100 100)" />
        <ellipse cx="100" cy="100" rx="90" ry="30" transform="rotate(90 100 100)" />
        <ellipse cx="100" cy="100" rx="90" ry="30" transform="rotate(135 100 100)" />
      </motion.svg>
    </div>
  );
};

export const WireframeCube: React.FC<{ className?: string }> = ({ className }) => (
  <motion.div 
    className={`pointer-events-none opacity-[0.05] dark:opacity-[0.08] ${className}`}
    animate={{ rotate: 360 }}
    transition={{ duration: 50, ease: "linear", repeat: Infinity }}
  >
    <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="0.5" className="w-full h-full">
       <path d="M50 15 L85 35 L85 75 L50 95 L15 75 L15 35 Z" />
       <path d="M50 15 L50 55 L85 75" />
       <path d="M50 55 L15 75" />
       <path d="M15 35 L50 55" />
    </svg>
  </motion.div>
);

export const WireframePyramid: React.FC<{ className?: string }> = ({ className }) => (
   <motion.div 
    className={`pointer-events-none opacity-[0.05] dark:opacity-[0.08] ${className}`}
    animate={{ rotate: -360 }}
    transition={{ duration: 60, ease: "linear", repeat: Infinity }}
  >
    <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="0.5" className="w-full h-full">
       <path d="M50 10 L85 80 L15 80 Z" />
       <path d="M50 10 L50 70" />
       <path d="M15 80 L50 40 L85 80" /> 
    </svg>
  </motion.div>
);

export const AbstractCube: React.FC<{ className?: string }> = ({ className }) => (
  <motion.div
    className={`pointer-events-none opacity-[0.05] dark:opacity-[0.08] ${className}`}
    animate={{ rotate: -360 }}
    transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
  >
    <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="0.5" className="w-full h-full">
      <rect x="20" y="20" width="60" height="60" transform="rotate(45 50 50)" />
      <rect x="20" y="20" width="60" height="60" transform="rotate(15 50 50)" opacity="0.6" />
      <rect x="20" y="20" width="60" height="60" transform="rotate(75 50 50)" opacity="0.6" />
      <circle cx="50" cy="50" r="5" fill="currentColor" opacity="0.3" />
    </svg>
  </motion.div>
);

export const FlowField: React.FC<{ className?: string }> = ({ className }) => (
  <div className={`pointer-events-none opacity-[0.03] text-teal-900 dark:text-teal-400 ${className}`}>
    <svg viewBox="0 0 1440 800" fill="none" stroke="currentColor" strokeWidth="1" className="w-full h-full preserve-3d">
      {[0, 1, 2, 3].map(i => (
        <motion.path
          key={i}
          d={`M-100,${200 + i * 150} C300,${100 + i * 150} 600,${300 + i * 150} 1540,${200 + i * 150}`}
          animate={{ 
            d: [
              `M-100,${200 + i * 150} C300,${100 + i * 150} 600,${300 + i * 150} 1540,${200 + i * 150}`,
              `M-100,${250 + i * 150} C400,${50 + i * 150} 700,${350 + i * 150} 1540,${250 + i * 150}`,
              `M-100,${200 + i * 150} C300,${100 + i * 150} 600,${300 + i * 150} 1540,${200 + i * 150}`
            ]
          }}
          transition={{ duration: 15 + i * 2, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </svg>
  </div>
);

export const DoodleArrow: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <motion.path
      d="M10,50 Q30,20 80,40"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 1.5, ease: "easeInOut" }}
    />
    <motion.path
      d="M70,30 L80,40 L75,55"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 0.5, delay: 1.2, ease: "easeOut" }}
    />
  </svg>
);

export const DoodleScribble: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 200 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <motion.path
      d="M5,20 Q30,5 50,20 T100,20 T150,20 T195,20"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 2, ease: "easeInOut" }}
    />
  </svg>
);

export const StickerBadge: React.FC<{ children: React.ReactNode, className?: string, rotate?: number }> = ({ children, className = "", rotate = 12 }) => (
  <motion.div
    initial={{ scale: 0, rotate: rotate - 20 }}
    animate={{ scale: 1, rotate: rotate }}
    transition={{ type: "spring", stiffness: 200, damping: 12, delay: 1.5 }}
    className={`absolute bg-yellow-300 text-navy-900 font-bold font-serif italic px-4 py-2 rounded-lg shadow-lg border-2 border-white transform origin-center z-20 ${className}`}
    style={{ rotate: `${rotate}deg` }}
  >
    {children}
  </motion.div>
);

export const Floating3D: React.FC<{ className?: string, delay?: number, children: React.ReactNode }> = ({ className, delay = 0, children }) => (
  <motion.div
    animate={{
      y: [0, -15, 0],
      rotate: [0, 5, -5, 0],
    }}
    transition={{
      duration: 6,
      repeat: Infinity,
      repeatType: "mirror",
      ease: "easeInOut",
      delay: delay
    }}
    className={`absolute ${className}`}
  >
    {children}
  </motion.div>
);

// --- Persistent Global Background ---

const DriftingBlob: React.FC<{ 
  variant?: 'primary' | 'accent' | 'subtle' | 'warm',
  className?: string,
  delay?: number,
  duration?: number
}> = ({ variant, className, delay = 0, duration = 20 }) => (
  <motion.div 
    className={`absolute ${className}`}
    animate={{ 
      x: [0, 50, -50, 0], 
      y: [0, -50, 50, 0],
      scale: [1, 1.1, 0.9, 1]
    }}
    transition={{ 
      duration: duration, 
      repeat: Infinity, 
      repeatType: "mirror", 
      ease: "easeInOut",
      delay: delay 
    }}
  >
    <GradientOrb variant={variant} size="w-full h-full" />
  </motion.div>
);

export const GlobalBackground: React.FC<{ dark?: boolean }> = ({ dark = false }) => {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-sand-100 dark:bg-navy-950 transition-colors duration-500">
      {/* Base Grid */}
      <MeshGrid />
      
      {/* Flow Lines - Subtle Data Stream */}
      <div className="absolute inset-0 z-0 opacity-40">
        <FlowField />
      </div>

      {/* 3D Wireframe Globe - Hero Right */}
      <div className={`absolute -top-[10%] -right-[5%] w-[70vw] h-[70vw] md:w-[45vw] md:h-[45vw] z-0 ${dark ? 'text-teal-500/10' : 'text-navy-900/5'}`}>
        <WireframeGlobe />
      </div>

      {/* Abstract Cube - Hero Left */}
      <div className={`absolute top-[15%] -left-[10%] w-[50vw] h-[50vw] md:w-[30vw] md:h-[30vw] z-0 ${dark ? 'text-teal-400/10' : 'text-teal-600/5'}`}>
        <AbstractCube />
      </div>

      {/* Wireframe Cube - Mid Page */}
      <div className={`absolute top-[45%] -right-[5%] w-[30vw] h-[30vw] md:w-[20vw] md:h-[20vw] z-0 ${dark ? 'text-white/5' : 'text-navy-900/5'}`}>
        <WireframeCube />
      </div>

      {/* Wireframe Pyramid - Bottom Page */}
      <div className={`absolute bottom-[5%] left-[5%] w-[40vw] h-[40vw] md:w-[25vw] md:h-[25vw] z-0 ${dark ? 'text-white/5' : 'text-navy-900/5'}`}>
        <WireframePyramid />
      </div>

      <div className={`absolute bottom-[-15%] right-[-5%] w-[50vw] h-[50vw] z-0 opacity-30 ${dark ? 'text-teal-500/10' : 'text-navy-900/5'}`}>
         <WireframeGlobe className="rotate-90" />
      </div>

      {/* Drifting Gradients */}
      <DriftingBlob 
        variant="accent" 
        className="top-[-10%] left-[-10%] w-[50vw] h-[50vw]" 
        duration={25} 
      />
      <DriftingBlob 
        variant="subtle" 
        className="top-[40%] right-[10%] w-[40vw] h-[40vw]" 
        delay={5} 
        duration={30} 
      />
      <DriftingBlob 
        variant="warm" 
        className="bottom-[-10%] left-[20%] w-[35vw] h-[35vw]" 
        delay={10} 
        duration={28} 
      />
      
      {/* Vignette */}
      <div className="absolute inset-0 bg-gradient-to-t from-sand-100/50 dark:from-navy-950/80 via-transparent to-sand-100/20 dark:to-navy-950/30" />
    </div>
  );
};
