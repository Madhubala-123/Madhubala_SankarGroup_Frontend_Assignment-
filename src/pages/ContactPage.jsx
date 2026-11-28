import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import ContactSection from '../components/ContactSection';

/**
 * Dedicated Demo Request & Contact page (/contact) with automatic
 * selected-plan population from Pricing or Onboarding.
 */
export default function ContactPage() {
  const nameInputRef = useRef(null);

  useEffect(() => {
    window.setTimeout(() => {
      nameInputRef.current?.focus({ preventScroll: true });
    }, 150);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.25 }}
      className="bg-[#F8F7F2] bg-editorial-grid min-h-[80vh]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#12372A]/15 bg-[#E6EDE5] px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#12372A] mb-3">
          Contact &amp; Walkthrough
        </span>
        <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#12372A]">
          Request an InsightFlow AI Demo
        </h1>
      </div>

      <ContactSection nameInputRef={nameInputRef} standalone />
    </motion.div>
  );
}
