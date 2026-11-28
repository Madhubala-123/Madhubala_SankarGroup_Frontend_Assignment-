import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/landingData';

/**
 * Editorial 2-column FAQ section with an accessible five-question accordion.
 */
export default function FaqSection() {
  const [openId, setOpenId] = useState(FAQ_ITEMS[0].id);

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="py-20 sm:py-24 bg-[#F8F7F2] border-b border-[#12372A]/12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#12372A]/15 bg-[#E6EDE5] px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#12372A] mb-4">
              <span className="h-1.5 w-1.5 rounded-full bg-[#12372A]" />
              FAQ
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#18231D]">
              Frequently asked questions
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#44544B]">
              Details on connectors, SQL-free exploration, data governance, billing flexibility, and how this front-end demonstration works.
            </p>
          </div>

          <div className="lg:col-span-8 space-y-3">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              const panelId = `${item.id}-panel`;
              const buttonId = `${item.id}-button`;

              return (
                <div
                  key={item.id}
                  className={`rounded-2xl border transition-colors ${
                    isOpen
                      ? 'border-[#12372A]/35 bg-[#E6EDE5]/65'
                      : 'border-[#12372A]/12 bg-white hover:border-[#12372A]/25'
                  }`}
                >
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#12372A] rounded-2xl"
                    >
                      <span className="font-display text-sm sm:text-base font-semibold text-[#18231D]">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#12372A] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: 'easeOut' }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-5 sm:px-6 sm:pb-6 pt-0 text-sm leading-relaxed text-[#384940]">
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
