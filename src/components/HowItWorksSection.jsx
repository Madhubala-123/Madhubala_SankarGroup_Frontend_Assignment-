import React from 'react';
import { motion } from 'framer-motion';
import { PlugZap, BrainCircuit, LineChart, Check } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { HOW_IT_WORKS_STEPS } from '../data/landingData';

const STEP_ICONS = [PlugZap, BrainCircuit, LineChart];

/**
 * High-contrast dark Forest Green workflow section illustrating the
 * 3-step onboarding and decision intelligence pipeline.
 */
export default function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden bg-[#12372A] bg-editorial-grid-dark py-20 sm:py-24 text-[#F8F7F2]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          theme="dark"
          eyebrow="Workflow"
          title="From fragmented tables to clear decisions in three steps"
          description="Deploy a unified analytics workspace without building custom ETL pipelines or writing manual SQL."
        />

        <div className="relative grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Desktop pipeline connector */}
          <div
            aria-hidden="true"
            className="pointer-events-none hidden lg:block absolute left-[16%] right-[16%] top-12 h-px bg-[#D4F478]/30"
          />

          {HOW_IT_WORKS_STEPS.map((step, index) => {
            const StepIcon = STEP_ICONS[index] || PlugZap;

            return (
              <motion.div
                key={step.stepNumber}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.42, delay: index * 0.08, ease: 'easeOut' }}
                className="relative flex flex-col justify-between rounded-3xl border border-white/15 bg-[#0C261D] p-6 sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-xl bg-[#D4F478] text-[#12372A]">
                      <StepIcon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-sm font-semibold tracking-widest text-[#D4F478]">
                      STEP {step.stepNumber}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-semibold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#C8D7CA]">
                    {step.description}
                  </p>
                </div>

                <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5">
                  {step.highlights.map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-xs font-medium text-[#E6EDE5]">
                      <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#D4F478]/20 text-[#D4F478]">
                        <Check className="h-3 w-3" aria-hidden="true" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
