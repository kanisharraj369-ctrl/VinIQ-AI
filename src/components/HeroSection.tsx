import React from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  ShieldCheck,
  Zap,
  BrainCircuit,
  BarChart3,
  FileCheck2,
  Sparkles,
} from "lucide-react";
import { HeroCosmicGlobe } from "./HeroCosmicGlobe";
import { ClassLevel, SubjectId } from "../types";

interface HeroSectionProps {
  currentClass: ClassLevel;
  currentSubject: SubjectId;
  onNavigateTab: (tab: string) => void;
  onSelectClass: (cls: ClassLevel) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  currentClass,
  currentSubject,
  onNavigateTab,
  onSelectClass,
}) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative isolate w-full overflow-hidden bg-[#05140d] border-b border-emerald-900/40 pt-8 pb-12 sm:pt-10 sm:pb-14">
      {/* Clean Eco Harmonic Canvas */}
      <div className="absolute inset-0 z-0 opacity-90">
        <HeroCosmicGlobe className="w-full h-full min-h-[520px]" />
      </div>

      {/* Subtle Eco Atmospheric Radial Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[250px] bg-red-500/10 blur-[100px] pointer-events-none z-0" />
      <div className="absolute bottom-0 left-1/4 w-[450px] h-[180px] bg-teal-500/10 blur-[90px] pointer-events-none z-0" />

      {/* Hero Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        
        {/* Top Session Pill Badge */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.45 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-950/80 border border-emerald-500/30 shadow-[0_0_20px_rgba(16,185,129,0.15)] backdrop-blur-md mb-5"
        >
          <span className="w-2 h-2 rounded-full bg-red-400 shadow-[0_0_10px_rgba(224,35,28,0.65)]" />
          <span className="text-xs font-semibold tracking-wide uppercase text-emerald-100">
            Official CBSE Academic Session 2026–27
          </span>
          <span className="text-emerald-500/80">•</span>
          <span className="text-xs text-emerald-300 font-mono">Rationalised NCERT Matrix</span>
        </motion.div>

        {/* Big Display Headline */}
        <motion.h1
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.5, delay: prefersReducedMotion ? 0 : 0.1 }}
          className="text-[clamp(2.5rem,7.5vw,5.25rem)] font-medium tracking-[-0.045em] text-white max-w-5xl mx-auto leading-[1.02] text-balance"
        >
          <span className="block text-slate-100">Chief Academic Evaluator &</span>
          <span className="text-[#ff716a]">
            AI Neuro-Tutor
          </span>
        </motion.h1>

        {/* Subtitle Description */}
        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.5, delay: prefersReducedMotion ? 0 : 0.2 }}
          className="mt-5 text-[15px] sm:text-lg text-slate-200/90 max-w-3xl mx-auto leading-relaxed font-light"
        >
          Master CBSE <span className="text-emerald-300 font-semibold">Class 10 & 12</span> with verified NCERT pedagogical accuracy, strict step-wise board evaluations, multi-tier competency generation, and spaced neuro-retrieval.
        </motion.p>

        {/* Class Selection & Quick Action Controls */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.5, delay: prefersReducedMotion ? 0 : 0.3 }}
          className="mt-8 flex w-full max-w-5xl flex-wrap items-center justify-center gap-3"
        >
          {/* Class Toggle Pills */}
          <div className="flex items-center p-1 rounded-full bg-[#081f17]/90 border border-emerald-500/30 backdrop-blur-md shadow-md">
            <button
              type="button"
              aria-pressed={currentClass === "Class 10"}
              onClick={() => onSelectClass("Class 10")}
              className={`min-h-11 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 ${
                currentClass === "Class 10"
                  ? "bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-[0_0_15px_rgba(16,185,129,0.35)]"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Class 10 Secondary
            </button>
            <button
              type="button"
              aria-pressed={currentClass === "Class 12"}
              onClick={() => onSelectClass("Class 12")}
              className={`min-h-11 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 ${
                currentClass === "Class 12"
                  ? "bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-[0_0_15px_rgba(16,185,129,0.35)]"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Class 12 Senior Secondary
            </button>
          </div>

          {/* Primary Action Button */}
          <button
            onClick={() => onNavigateTab("adaptive")}
            className="group relative inline-flex min-h-12 items-center gap-2.5 px-6 py-2.5 rounded-full bg-[#e0231c] text-white font-semibold text-sm hover:bg-[#f13b32] transition-all duration-200 shadow-[0_5px_18px_rgba(224,35,28,0.24)] hover:scale-[1.02] active:scale-[0.98] border border-red-300/30"
          >
            <Zap className="w-4 h-4 text-white" />
            <span>Launch Adaptive Engine (L1 ➔ L6)</span>
            <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
          </button>

          {/* AI Neuro-Tutor Button */}
          <button
            onClick={() => onNavigateTab("tutor")}
            className="group relative inline-flex min-h-12 items-center gap-2.5 px-5 py-2.5 rounded-full bg-slate-900/90 text-emerald-200 border border-emerald-500/30 font-semibold text-sm hover:bg-emerald-950/60 hover:text-white transition-all duration-200 shadow-sm hover:scale-[1.02] active:scale-[0.98] backdrop-blur-md"
          >
            <Sparkles className="w-4 h-4 text-emerald-400" />
            <span>Start AI Neuro-Tutor</span>
          </button>

          {/* Secondary Action Pill */}
          <button
            onClick={() => onNavigateTab("evaluator")}
            className="inline-flex min-h-12 items-center gap-2 px-5 py-2.5 rounded-full bg-[#261513]/90 border border-red-400/30 text-red-100 font-semibold text-sm hover:bg-[#3b1715] hover:border-red-300/60 transition-all duration-200 backdrop-blur-md"
          >
            <FileCheck2 className="w-4 h-4 text-emerald-400" />
            <span>Evaluate My Answer →</span>
          </button>
        </motion.div>

        {/* Clean Eco HUD Cards */}
        <div className="relative w-full max-w-5xl mt-10 sm:mt-14 grid grid-cols-1 sm:grid-cols-3 gap-0 border-y border-white/10 text-left">
          
          {/* Card 1: Step-wise Marking Schemes */}
          <motion.button
            type="button"
            onClick={() => onNavigateTab("evaluator")}
            whileHover={{ y: -3 }}
            className="group relative flex min-h-36 flex-col items-start p-4 sm:p-5 sm:border-r sm:border-white/10 text-left transition-colors hover:bg-white/[0.025] focus-visible:z-10"
          >
            <span className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-xl bg-emerald-950/80 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
              </span>
              <span>
                <span className="block text-[11px] font-mono uppercase tracking-wider text-emerald-400">
                  Step-Wise Rubric
                </span>
                <span className="block text-sm font-bold text-white group-hover:text-emerald-200 transition-colors">
                  0.5m Precision Marking
                </span>
              </span>
            </span>
            <span className="mt-2.5 block text-xs text-slate-300 leading-relaxed">
              Deduction breakdown, error classification (<span className="text-emerald-300 font-medium">Mistake → Cause → Fix</span>), and NCERT model answers.
            </span>
          </motion.button>

          {/* Card 2: 4-Section Neuro-Tutor Protocol */}
          <motion.button
            type="button"
            onClick={() => onNavigateTab("tutor")}
            whileHover={{ y: -3 }}
            className="group relative flex min-h-36 flex-col items-start p-4 sm:p-5 sm:border-r sm:border-white/10 text-left transition-colors hover:bg-white/[0.025] focus-visible:z-10"
          >
            <span className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-xl bg-teal-950/80 border border-teal-500/30 flex items-center justify-center text-teal-400">
                <BrainCircuit className="w-5 h-5 text-teal-400" />
              </span>
              <span>
                <span className="block text-[11px] font-mono uppercase tracking-wider text-teal-400">
                  AI Neuro-Tutor
                </span>
                <span className="block text-sm font-bold text-white group-hover:text-teal-200 transition-colors">
                  4-Section NCERT Protocol
                </span>
              </span>
            </span>
            <span className="mt-2.5 block text-xs text-slate-300 leading-relaxed">
              Conceptual Core, Step-by-Step Exemplar, Board Pitfalls, and L0–L5 Socratic Diagnostics.
            </span>
          </motion.button>

          {/* Card 3: Spaced Revision & Diagnostic Matrix */}
          <motion.button
            type="button"
            onClick={() => onNavigateTab("dashboard")}
            whileHover={{ y: -3 }}
            className="group relative flex min-h-36 flex-col items-start p-4 sm:p-5 text-left transition-colors hover:bg-white/[0.025] focus-visible:z-10"
          >
            <span className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-xl bg-emerald-950/80 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <BarChart3 className="w-5 h-5 text-emerald-400" />
              </span>
              <span>
                <span className="block text-[11px] font-mono uppercase tracking-wider text-emerald-400">
                  Memory Mastery
                </span>
                <span className="block text-sm font-bold text-white group-hover:text-emerald-200 transition-colors">
                  Spaced Retrieval & Lab
                </span>
              </span>
            </span>
            <span className="mt-2.5 block text-xs text-slate-300 leading-relaxed">
              Day 0 to Day 30 scheduled retention loops and Accountancy 10-Step / BST 5-Step Protocol Labs.
            </span>
          </motion.button>

        </div>
      </div>
    </section>
  );
};
