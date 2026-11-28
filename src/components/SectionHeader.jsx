import React from 'react';
import { motion } from 'framer-motion';

/**
 * Editorial section header supporting both light ivory and dark forest themes.
 */
export default function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'center',
  theme = 'light',
}) {
  const isDark = theme === 'dark';
  const alignmentClasses =
    align === 'left' ? 'text-left items-start' : 'text-center items-center mx-auto';

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className={`flex flex-col max-w-2xl mb-11 md:mb-14 ${alignmentClasses}`}
    >
      {eyebrow && (
        <span
          className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider mb-4 ${
            isDark
              ? 'border border-[#D4F478]/35 bg-[#D4F478]/10 text-[#D4F478]'
              : 'border border-[#12372A]/15 bg-[#E6EDE5] text-[#12372A]'
          }`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              isDark ? 'bg-[#D4F478]' : 'bg-[#12372A]'
            }`}
          />
          {eyebrow}
        </span>
      )}
      <h2
        className={`font-display text-2xl sm:text-3xl lg:text-[2.5rem] font-semibold tracking-tight leading-[1.15] ${
          isDark ? 'text-[#F8F7F2]' : 'text-[#18231D]'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-sm sm:text-base leading-relaxed ${
            isDark ? 'text-[#C8D7CA]' : 'text-[#44544B]'
          }`}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}
