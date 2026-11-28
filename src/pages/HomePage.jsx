import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import HeroSection from '../components/HeroSection';
import FeaturesSection from '../components/FeaturesSection';
import HowItWorksSection from '../components/HowItWorksSection';
import DashboardPreviewSection from '../components/DashboardPreviewSection';
import PricingSection from '../components/PricingSection';
import FaqSection from '../components/FaqSection';
import ContactSection from '../components/ContactSection';

/**
 * Primary landing page preserving all Sankar Group assignment sections
 * while linking seamlessly into dedicated multi-page experiences.
 */
export default function HomePage() {
  const contactNameRef = useRef(null);

  const scrollToContactAndFocus = () => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
      window.setTimeout(() => {
        contactNameRef.current?.focus({ preventScroll: true });
      }, 450);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.25 }}
    >
      <HeroSection onRequestDemo={scrollToContactAndFocus} />
      <FeaturesSection />
      <HowItWorksSection />
      <DashboardPreviewSection />
      <PricingSection onPlanSelected={scrollToContactAndFocus} showPageLinks />
      <FaqSection />
      <ContactSection nameInputRef={contactNameRef} />
    </motion.div>
  );
}
