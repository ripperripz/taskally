import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Plus, Minus } from 'lucide-react';
import { DoodleScribble } from '../components/AbstractVisuals';
import { FadeIn, StaggerText } from '../components/Animations';

const AccordionItem: React.FC<{ question: string, answer: string }> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-navy-900/10 dark:border-white/10">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 flex items-center justify-between text-left group"
      >
        <span className="text-lg md:text-xl font-medium text-navy-900 dark:text-white group-hover:text-teal-700 dark:group-hover:text-teal-400 transition-colors">
          {question}
        </span>
        <span className={`transition-transform duration-300 text-teal-600 dark:text-teal-400 ${isOpen ? 'rotate-180' : ''}`}>
           {isOpen ? <Minus size={20} /> : <Plus size={20} />}
        </span>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="pb-8 text-navy-800/70 dark:text-navy-200/70 leading-relaxed max-w-2xl">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const About: React.FC = () => {
  return (
    <div className="relative w-full pt-32 pb-20">
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Manifesto Section */}
        <section className="mb-32">
          <FadeIn viewportTrigger={false}>
            <div className="text-teal-600 dark:text-teal-400 font-bold uppercase tracking-widest text-xs mb-8">The Manifesto</div>
            <h1 className="text-5xl md:text-7xl xl:text-8xl font-bold tracking-tighter text-navy-900 dark:text-white mb-12 leading-[0.92] -ml-1">
              <StaggerText className="pb-1" viewportTrigger={false}>Work is not</StaggerText> <br/>
              <StaggerText delay={0.15} className="font-serif italic font-light text-teal-700 dark:text-teal-400 pb-1" viewportTrigger={false}>just busywork.</StaggerText>
            </h1>
          </FadeIn>
          
          <FadeIn delay={0.2} className="space-y-8 text-xl md:text-2xl font-medium text-navy-800/80 dark:text-navy-200/80 leading-relaxed font-serif" viewportTrigger={false}>
            <p>
              We believe the modern workday has been corrupted. Founders and creators spend 60% of their time on "work about work"—scheduling, sorting, filing, and replying.
            </p>
            <p>
              Technology promised to save us time. Instead, it gave us notifications.
            </p>
            <p className="text-navy-900 dark:text-white border-l-4 border-teal-500 pl-6 py-2">
              TaskAlly exists to fulfill the original promise of automation. We don't want you to engage with our software. We want you to engage with your life's work.
            </p>
          </FadeIn>
          
          <FadeIn delay={0.4} className="mt-16 flex items-center gap-4" viewportTrigger={false}>
             <div className="h-px bg-navy-900/10 dark:bg-white/10 flex-1" />
             <div className="relative group cursor-pointer">
                <DoodleScribble className="w-32 text-navy-900/20 dark:text-white/20 group-hover:text-teal-500/40 transition-colors duration-500" />
                <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity text-teal-600 dark:text-teal-400">
                  Signature
                </span>
             </div>
             <div className="h-px bg-navy-900/10 dark:bg-white/10 flex-1" />
          </FadeIn>
        </section>

        {/* FAQ Section */}
        <section className="mb-20">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-bold text-navy-900 dark:text-white mb-12">Common Questions</h2>
            <div className="bg-white/50 dark:bg-navy-900/50 backdrop-blur-md rounded-[2rem] p-8 md:p-12 border border-white dark:border-white/5 shadow-sm hover:shadow-xl dark:shadow-black/20 transition-shadow duration-500">
              <AccordionItem 
                question="Is a human involved in the loop?" 
                answer="By default, no. TaskAlly is fully autonomous. However, for the first week, we offer a 'Training Wheels' mode where the AI drafts actions for your approval before executing them." 
              />
              <AccordionItem 
                question="How secure is my data?" 
                answer="We use bank-grade encryption and operate on a zero-retention policy for sensitive context. We are SOC2 Type II compliant and never train our public models on your private data." 
              />
              <AccordionItem 
                question="Does it work with my existing email?" 
                answer="Yes. TaskAlly integrates seamlessly with Google Workspace, Outlook, and iCloud. No need to switch providers." 
              />
              <AccordionItem 
                question="Can I cancel anytime?" 
                answer="Absolutely. You are billed monthly and can cancel with a single click from your dashboard (which you'll rarely need to visit)." 
              />
            </div>
          </FadeIn>
        </section>

      </div>
    </div>
  );
};

export default About;