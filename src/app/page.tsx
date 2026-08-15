"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Clock, Layers } from "lucide-react";

export default function WelcomePage() {
  return (
    <main className="flex-1 flex flex-col items-center justify-center p-6 relative overflow-hidden h-screen">
      {/* Background decoration */}
      <div className="absolute top-[-20%] left-[-10%] w-96 h-96 bg-brand-blue/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[30rem] h-[30rem] bg-brand-orange/10 rounded-full blur-3xl pointer-events-none" />

      <motion.div 
        className="max-w-3xl w-full text-center space-y-8 relative z-10"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="space-y-4">
          <motion.h1 
            className="text-5xl md:text-7xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-brand-blue to-brand-orange"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            Think. Solve. Sell. Execute.
          </motion.h1>
          <motion.h2 
            className="text-2xl md:text-3xl font-semibold text-brand-black dark:text-white"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            Welcome to the Brand Buzzer Assessment.
          </motion.h2>
        </div>

        <motion.p 
          className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          This isn't a test of how much you can memorize. It's a test of how you think, solve problems, use technology and create business impact.
        </motion.p>

        <motion.div 
          className="flex flex-col sm:flex-row items-center justify-center gap-6 py-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <div className="flex items-center gap-2 text-brand-blue-800 dark:text-brand-blue-600 bg-white dark:bg-brand-blue-900/50 px-4 py-2 rounded-full shadow-sm border border-brand-blue/10">
            <Clock className="w-5 h-5 text-brand-orange" />
            <span className="font-medium">Estimated time: 25–35 minutes</span>
          </div>
          <div className="flex items-center gap-2 text-brand-blue-800 dark:text-brand-blue-600 bg-white dark:bg-brand-blue-900/50 px-4 py-2 rounded-full shadow-sm border border-brand-blue/10">
            <Layers className="w-5 h-5 text-brand-orange" />
            <span className="font-medium">10 Sections | Scenario-Based</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1 }}
        >
          <Link href="/candidate-info" className="inline-flex items-center justify-center gap-2 bg-brand-orange hover:bg-brand-orange-hover text-white text-lg font-bold py-4 px-10 rounded-full transition-all hover:shadow-[0_0_20px_rgba(255,107,0,0.4)] hover:scale-105 active:scale-95 group">
            Start Assessment
            <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </motion.div>
    </main>
  );
}
