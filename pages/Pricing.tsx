import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Star, Building2, ArrowRight } from 'lucide-react';
import { FadeIn, StaggerText } from '../components/Animations';
import { Floating3D, WireframePyramid } from '../components/AbstractVisuals';

const PricingCard: React.FC<{ 
  tier: string, 
  price: string, 
  desc: string, 
  features: string[], 
  recommended?: boolean,
  monthly: boolean,
  delay: number 
}> = ({ tier, price, desc, features, recommended = false, monthly, delay }) => (
  <motion.div 
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay, ease: "easeOut" }}
    className={`relative p-8 md:p-10 rounded-[2.5rem] border transition-all duration-500 flex flex-col h-full group ${
      recommended 
        ? 'bg-navy-900 text-white border-navy-800 shadow-2xl shadow-navy-900/40 scale-100 md:scale-105 z-10 ring-4 ring-navy-900/5 dark:ring-white/5 cursor-default dark:bg-navy-800 dark:border-teal-500/30 dark:shadow-teal-900/20' 
        : 'bg-white/60 dark:bg-navy-900/40 backdrop-blur-xl border-white/60 dark:border-white/5 text-navy-900 dark:text-white hover:border-teal-400/30 hover:bg-white/80 dark:hover:bg-navy-800/60 hover:shadow-xl hover:shadow-navy-900/5 dark:hover:shadow-black/40 cursor-pointer'
    }`}
  >
    {recommended && (
      <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-teal-500 text-white text-[10px] font-bold uppercase tracking-[0.2em] px-5 py-2.5 rounded-full shadow-lg flex items-center gap-2 whitespace-nowrap">
        <Star className="w-3 h-3 fill-current" />
        Most Popular
      </div>
    )}
    
    <div className="mb-10 text-center">
      <h3 className={`text-xs font-bold uppercase tracking-widest mb-4 ${recommended ? 'text-teal-400' : 'text-teal-600 dark:text-teal-400'}`}>
        {tier}
      </h3>
      <div className="flex items-center justify-center gap-1 mb-4">
        <span className="text-5xl md:text-6xl font-bold tracking-tighter">
          {monthly ? price : '$' + Math.round(parseInt(price.replace('$','')) * 0.85)}
        </span>
        <span className={`text-sm font-medium ${recommended ? 'text-navy-100/60' : 'text-navy-900/40 dark:text-white/40'}`}>/mo</span>
      </div>
      <p className={`text-sm leading-relaxed font-medium ${recommended ? 'text-navy-100/70' : 'text-navy-600 dark:text-navy-300'}`}>
        {desc}
      </p>
    </div>

    <div className={`h-px w-full mb-8 ${recommended ? 'bg-white/10' : 'bg-navy-900/5 dark:bg-white/10'}`} />

    <ul className="space-y-4 mb-10 flex-grow">
      {features.map((feat, i) => (
        <li key={i} className="flex items-start gap-3 text-sm group-hover:translate-x-1 transition-transform duration-300">
          <div className={`mt-0.5 min-w-[1.25rem] h-5 rounded-full flex items-center justify-center ${recommended ? 'bg-teal-500/20 text-teal-400' : 'bg-teal-50 dark:bg-teal-900/30 text-teal-700 dark:text-teal-400'}`}>
             <Check className="w-3 h-3" strokeWidth={3} />
          </div>
          <span className={recommended ? 'text-navy-50' : 'text-navy-700 dark:text-navy-200'}>{feat}</span>
        </li>
      ))}
    </ul>

    <button className={`w-full py-4 rounded-2xl font-bold text-sm transition-all duration-300 ${
      recommended 
        ? 'bg-white text-navy-900 hover:bg-teal-50' 
        : 'bg-navy-900 dark:bg-white text-white dark:text-navy-900 hover:bg-navy-800 dark:hover:bg-sand-200 hover:shadow-lg hover:shadow-navy-900/10'
    }`}>
      Choose {tier}
    </button>
  </motion.div>
);

const Pricing: React.FC = () => {
  const [isMonthly, setIsMonthly] = useState(true);

  return (
    <div className="relative min-h-screen pt-40 pb-20 px-6 overflow-hidden">
      <Floating3D className="top-24 left-[10%] opacity-20 hidden md:block">
         <WireframePyramid className="w-48 h-48 text-navy-900 dark:text-white" />
      </Floating3D>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0 }}
            className="inline-block mb-6"
          >
             <span className="text-teal-600 dark:text-teal-400 font-bold tracking-widest uppercase text-xs px-3 py-1 bg-teal-50 dark:bg-teal-900/30 rounded-full border border-teal-100 dark:border-teal-800 hover:bg-teal-100 dark:hover:bg-teal-900/50 transition-colors cursor-default">Investment</span>
          </motion.div>
          
          <div className="mb-8">
            <h1 className="text-5xl md:text-7xl xl:text-8xl font-bold text-navy-900 dark:text-white tracking-tighter leading-[0.92] -ml-1">
              <StaggerText className="pb-1" viewportTrigger={false}>Pricing as simple</StaggerText> <br/>
              <StaggerText delay={0.15} className="font-serif italic font-light text-teal-700 dark:text-teal-400 pb-1" viewportTrigger={false}>as the service.</StaggerText>
            </h1>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-1 p-1.5 bg-white/70 dark:bg-navy-900/70 backdrop-blur-xl rounded-full border border-white/50 dark:border-white/10 shadow-lg shadow-navy-900/5 dark:shadow-black/20 hover:scale-105 transition-transform duration-300"
          >
            <button 
              onClick={() => setIsMonthly(true)}
              className={`px-8 py-3 rounded-full text-sm font-bold transition-all duration-300 ${isMonthly ? 'bg-navy-900 dark:bg-white text-white dark:text-navy-900 shadow-md' : 'text-navy-600 dark:text-navy-300 hover:text-navy-900 dark:hover:text-white'}`}
            >
              Monthly
            </button>
            <button 
              onClick={() => setIsMonthly(false)}
              className={`px-8 py-3 rounded-full text-sm font-bold transition-all duration-300 ${!isMonthly ? 'bg-navy-900 dark:bg-white text-white dark:text-navy-900 shadow-md' : 'text-navy-600 dark:text-navy-300 hover:text-navy-900 dark:hover:text-white'}`}
            >
              Yearly <span className={`text-[10px] ml-1 px-1.5 py-0.5 rounded-full ${!isMonthly ? 'bg-teal-500 text-white' : 'bg-teal-100 dark:bg-teal-900/50 text-teal-700 dark:text-teal-300'}`}>-15%</span>
            </button>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start mb-24">
          <PricingCard 
            tier="Solopreneur"
            price="$49"
            desc="For consultants and creators."
            monthly={isMonthly}
            delay={0.3}
            features={[
              "Inbox triaging (500 emails/mo)",
              "Basic Calendar Management",
              "Standard 24h response time",
              "1 Connected Account"
            ]}
          />
          <PricingCard 
            tier="Growth"
            price="$129"
            recommended={true}
            desc="For small teams and high-volume professionals."
            monthly={isMonthly}
            delay={0.4}
            features={[
              "Inbox Zero Guarantee (Unlimited)",
              "Complex Negotiation Engine",
              "Client 'Whispering' (AI Drafting)",
              "Priority Processing",
              "3 Connected Accounts",
              "Slack Integration"
            ]}
          />
          <PricingCard 
            tier="Agency"
            price="$299"
            desc="Full operations autonomy."
            monthly={isMonthly}
            delay={0.5}
            features={[
              "Everything in Growth",
              "Dedicated Account Manager",
              "Custom Workflows & API",
              "Phone/Voice Answering",
              "Unlimited Accounts",
              "White-glove Onboarding"
            ]}
          />
        </div>

        {/* Enterprise CTA */}
        <FadeIn delay={0.6}>
          <div className="relative bg-navy-900 dark:bg-black rounded-[2.5rem] p-8 md:p-12 lg:p-16 overflow-hidden border border-navy-800 dark:border-white/10 flex flex-col md:flex-row items-center justify-between gap-12 group cursor-default">
            <div className="absolute top-0 right-0 p-16 opacity-10 dark:opacity-20 pointer-events-none transition-transform duration-700 group-hover:rotate-12">
               <Building2 className="w-64 h-64 text-white" strokeWidth={0.5} />
            </div>
            <div className="relative z-10 max-w-2xl">
               <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-white text-xs font-bold uppercase tracking-widest mb-6">
                 <Building2 size={14} /> Enterprise
               </div>
               <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-6">
                 Need custom architecture?
               </h2>
               <p className="text-lg text-navy-100/80 leading-relaxed">
                 For organizations requiring on-premise deployment, custom LLM fine-tuning, or dedicated support infrastructure. We build bespoke operational layers for the Fortune 500.
               </p>
            </div>
            <div className="relative z-10 flex-shrink-0">
               <button className="px-10 py-5 bg-white text-navy-900 rounded-full font-bold text-lg hover:bg-teal-50 transition-colors shadow-xl flex items-center gap-3 group/btn">
                 Contact Sales
                 <ArrowRight size={20} className="group-hover/btn:translate-x-1 transition-transform" />
               </button>
            </div>
          </div>
        </FadeIn>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-24 text-center pb-12"
        >
          <p className="text-navy-500 dark:text-navy-400 text-sm font-medium">
            All plans include a 14-day free trial. No credit card required.
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default Pricing;