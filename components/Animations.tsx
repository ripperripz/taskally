import React from 'react';
import { motion } from 'framer-motion';

export const StaggerText: React.FC<{ 
  children: React.ReactNode, 
  delay?: number, 
  className?: string, 
  viewportTrigger?: boolean 
}> = ({ children, delay = 0, className = "", viewportTrigger = true }) => {
  return (
    <span className={`inline-block overflow-hidden align-bottom ${className}`}>
      <motion.span
        initial={{ y: "100%" }}
        animate={viewportTrigger ? undefined : { y: 0 }}
        whileInView={viewportTrigger ? { y: 0 } : undefined}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
        className="block"
      >
        {children}
      </motion.span>
    </span>
  );
};

export const FadeIn: React.FC<{ 
  children: React.ReactNode, 
  delay?: number, 
  className?: string, 
  viewportTrigger?: boolean 
}> = ({ children, delay = 0, className = "", viewportTrigger = true }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    animate={viewportTrigger ? undefined : { opacity: 1, y: 0 }}
    whileInView={viewportTrigger ? { opacity: 1, y: 0 } : undefined}
    viewport={{ once: true, margin: "-10%" }}
    transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);