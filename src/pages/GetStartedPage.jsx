import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  AlertCircle,
  BarChart3,
  ShieldAlert,
  RotateCcw,
} from 'lucide-react';
import { FEATURES, ONBOARDING_GOALS, PRICING_PLANS } from '../data/landingData';
import { useAppState } from '../context/AppStateContext';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const STEP_LABELS = [
  { number: 1, title: 'Workspace Profile' },
  { number: 2, title: 'Goals & Features' },
  { number: 3, title: 'Review & Launch' },
];

/**
 * Three-step interactive demonstration onboarding experience (/get-started).
 * No real authentication or external transmission occurs.
 */
export default function GetStartedPage() {
  const { selectedPlan, setSelectedPlan, showToast } = useAppState();
  const [step, setStep] = useState(1);
  const [completed, setCompleted] = useState(false);

  const [profile, setProfile] = useState({
    fullName: '',
    email: '',
    company: '',
    role: 'Founder / Executive',
    plan: selectedPlan || PRICING_PLANS[1].formValue,
  });

  const [selectedGoals, setSelectedGoals] = useState([ONBOARDING_GOALS[0].id]);
  const [selectedFeatures, setSelectedFeatures] = useState([FEATURES[0].id, FEATURES[2].id]);
  const [stepErrors, setStepErrors] = useState({});

  useEffect(() => {
    if (selectedPlan) {
      setProfile((prev) => ({ ...prev, plan: selectedPlan }));
    }
  }, [selectedPlan]);

  const validateStepOne = () => {
    const errs = {};
    if (profile.fullName.trim().length < 2) errs.fullName = 'Please enter your full name (at least 2 characters).';
    if (!EMAIL_PATTERN.test(profile.email.trim())) errs.email = 'Please enter a valid email address.';
    if (!profile.company.trim()) errs.company = 'Company or team name is required.';
    setStepErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const validateStepTwo = () => {
    const errs = {};
    if (selectedGoals.length === 0) errs.goals = 'Select at least one business goal.';
    if (selectedFeatures.length === 0) errs.features = 'Select at least one analytics capability.';
    setStepErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNext = () => {
    if (step === 1 && !validateStepOne()) return;
    if (step === 2 && !validateStepTwo()) return;
    setStepErrors({});
    setStep((prev) => Math.min(3, prev + 1));
  };

  const handlePrevious = () => {
    setStepErrors({});
    setStep((prev) => Math.max(1, prev - 1));
  };

  const toggleSelection = (list, setList, id) => {
    setList((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const handleComplete = () => {
    setCompleted(true);
    showToast('Demonstration workspace configured locally!');
  };

  const handleRestart = () => {
    setCompleted(false);
    setStep(1);
    setStepErrors({});
  };

  const progressPercentage = completed ? 100 : (step / 3) * 100;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.25 }}
      className="bg-[#F8F7F2] bg-editorial-grid min-h-[82vh] py-12 sm:py-16"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#12372A]/15 bg-[#E6EDE5] px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#12372A] mb-3">
            Guided Setup Demonstration
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#12372A]">
            Configure your InsightFlow workspace
          </h1>
          <p className="mt-2.5 text-sm sm:text-base text-[#44544B]">
            Three quick steps to tailor sample KPIs and explore the live analytics dashboard.
          </p>
        </div>

        {/* Demo notice */}
        <div className="mb-7 flex items-start gap-3 rounded-2xl border border-[#12372A]/15 bg-[#E6EDE5]/80 px-4 py-3 text-xs sm:text-sm text-[#12372A]">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#12372A]" aria-hidden="true" />
          <p>
            <strong>Demonstration Onboarding:</strong> No account is created and no personal data is transmitted or stored.
          </p>
        </div>

        {/* Main Card */}
        <div className="rounded-3xl border border-[#12372A]/15 bg-white p-6 sm:p-8 lg:p-10 shadow-xl shadow-[#12372A]/5">
          {/* Animated Step Progress Indicator */}
          <div className="mb-8">
            <div className="flex items-center justify-between gap-2 mb-3">
              {STEP_LABELS.map((item) => {
                const isActive = !completed && step === item.number;
                const isDone = completed || step > item.number;
                return (
                  <div key={item.number} className="flex items-center gap-2">
                    <span
                      className={`flex h-7 w-7 items-center justify-center rounded-full font-mono text-xs font-semibold transition-colors ${
                        isDone
                          ? 'bg-[#D4F478] text-[#12372A]'
                          : isActive
                          ? 'bg-[#12372A] text-[#D4F478]'
                          : 'bg-[#E6EDE5] text-[#5B6D63]'
                      }`}
                    >
                      {isDone ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : item.number}
                    </span>
                    <span
                      className={`hidden sm:inline text-xs font-semibold ${
                        isActive || isDone ? 'text-[#12372A]' : 'text-[#73857B]'
                      }`}
                    >
                      {item.title}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="h-2 w-full overflow-hidden rounded-full bg-[#E6EDE5]">
              <motion.div
                className="h-full rounded-full bg-[#12372A]"
                initial={false}
                animate={{ width: `${progressPercentage}%` }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
              />
            </div>
          </div>

          {completed ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="rounded-2xl bg-[#12372A] p-7 sm:p-9 text-center text-[#F8F7F2]"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#D4F478] text-[#12372A]">
                <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
              </div>
              <h2 className="mt-5 font-display text-2xl sm:text-3xl font-bold text-white">
                Demo Workspace Ready for {profile.company}
              </h2>
              <p className="mt-2.5 mx-auto max-w-lg text-sm sm:text-base text-[#C8D7CA]">
                Welcome, <strong className="text-white">{profile.fullName}</strong>. Your{' '}
                <strong className="text-[#D4F478]">{profile.plan}</strong> simulation is pre-configured with{' '}
                {selectedGoals.length} goal(s) and {selectedFeatures.length} selected analytics module(s).
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <Link
                  to="/dashboard"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#D4F478] px-6 py-3 text-sm font-semibold text-[#12372A] transition-colors hover:bg-[#c8eb61]"
                >
                  <BarChart3 className="h-4 w-4" aria-hidden="true" />
                  Explore Live Dashboard
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/25 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                >
                  Book Guided Demo
                </Link>

                <button
                  type="button"
                  onClick={handleRestart}
                  className="inline-flex items-center gap-1.5 rounded-xl px-4 py-3 text-xs font-medium text-[#C8D7CA] hover:text-white"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Restart Setup
                </button>
              </div>
            </motion.div>
          ) : (
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step-1"
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-5"
                >
                  <div>
                    <h2 className="font-display text-xl font-semibold text-[#18231D]">
                      Step 1: Basic Workspace Details
                    </h2>
                    <p className="mt-1 text-sm text-[#44544B]">
                      Tell us who is exploring the demonstration workspace.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="onboard-name" className="block text-xs font-semibold text-[#18231D] mb-2">
                        Full Name <span className="text-rose-700">*</span>
                      </label>
                      <input
                        id="onboard-name"
                        type="text"
                        placeholder="Alex Morgan"
                        value={profile.fullName}
                        onChange={(e) => setProfile((p) => ({ ...p, fullName: e.target.value }))}
                        aria-invalid={Boolean(stepErrors.fullName)}
                        className="w-full rounded-xl border border-[#12372A]/20 bg-[#F8F7F2] px-4 py-2.5 text-sm text-[#18231D] focus:border-[#12372A] focus:outline-none focus:ring-2 focus:ring-[#12372A]/20"
                      />
                      {stepErrors.fullName && (
                        <p role="alert" className="mt-1.5 flex items-center gap-1 text-xs font-medium text-rose-700">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          {stepErrors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="onboard-email" className="block text-xs font-semibold text-[#18231D] mb-2">
                        Work Email <span className="text-rose-700">*</span>
                      </label>
                      <input
                        id="onboard-email"
                        type="email"
                        placeholder="alex@northstar.example"
                        value={profile.email}
                        onChange={(e) => setProfile((p) => ({ ...p, email: e.target.value }))}
                        aria-invalid={Boolean(stepErrors.email)}
                        className="w-full rounded-xl border border-[#12372A]/20 bg-[#F8F7F2] px-4 py-2.5 text-sm text-[#18231D] focus:border-[#12372A] focus:outline-none focus:ring-2 focus:ring-[#12372A]/20"
                      />
                      {stepErrors.email && (
                        <p role="alert" className="mt-1.5 flex items-center gap-1 text-xs font-medium text-rose-700">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          {stepErrors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="onboard-company" className="block text-xs font-semibold text-[#18231D] mb-2">
                        Company Name <span className="text-rose-700">*</span>
                      </label>
                      <input
                        id="onboard-company"
                        type="text"
                        placeholder="Northstar Analytics"
                        value={profile.company}
                        onChange={(e) => setProfile((p) => ({ ...p, company: e.target.value }))}
                        aria-invalid={Boolean(stepErrors.company)}
                        className="w-full rounded-xl border border-[#12372A]/20 bg-[#F8F7F2] px-4 py-2.5 text-sm text-[#18231D] focus:border-[#12372A] focus:outline-none focus:ring-2 focus:ring-[#12372A]/20"
                      />
                      {stepErrors.company && (
                        <p role="alert" className="mt-1.5 flex items-center gap-1 text-xs font-medium text-rose-700">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          {stepErrors.company}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="onboard-plan" className="block text-xs font-semibold text-[#18231D] mb-2">
                        Selected Plan
                      </label>
                      <select
                        id="onboard-plan"
                        value={profile.plan}
                        onChange={(e) => {
                          setProfile((p) => ({ ...p, plan: e.target.value }));
                          setSelectedPlan(e.target.value);
                        }}
                        className="w-full rounded-xl border border-[#12372A]/20 bg-[#F8F7F2] px-4 py-2.5 text-sm text-[#18231D] focus:border-[#12372A] focus:outline-none focus:ring-2 focus:ring-[#12372A]/20"
                      >
                        {PRICING_PLANS.map((p) => (
                          <option key={p.id} value={p.formValue}>
                            {p.formValue}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step-2"
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-6"
                >
                  <div>
                    <h2 className="font-display text-xl font-semibold text-[#18231D]">
                      Step 2: Select Goals &amp; Preferred Capabilities
                    </h2>
                    <p className="mt-1 text-sm text-[#44544B]">
                      Choose the outcomes and modules you want highlighted in your preview.
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#12372A] mb-2.5">
                      Primary Business Goals <span className="text-rose-700">*</span>
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {ONBOARDING_GOALS.map((goal) => {
                        const checked = selectedGoals.includes(goal.id);
                        return (
                          <button
                            key={goal.id}
                            type="button"
                            onClick={() => toggleSelection(selectedGoals, setSelectedGoals, goal.id)}
                            aria-pressed={checked}
                            className={`flex items-center justify-between gap-2 rounded-xl border px-4 py-3 text-left text-sm font-medium transition-colors ${
                              checked
                                ? 'border-[#12372A] bg-[#12372A] text-[#D4F478]'
                                : 'border-[#12372A]/15 bg-[#F8F7F2] text-[#18231D] hover:bg-[#E6EDE5]'
                            }`}
                          >
                            <span>{goal.label}</span>
                            {checked && <Check className="h-4 w-4 shrink-0" aria-hidden="true" />}
                          </button>
                        );
                      })}
                    </div>
                    {stepErrors.goals && (
                      <p role="alert" className="mt-2 flex items-center gap-1 text-xs font-medium text-rose-700">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        {stepErrors.goals}
                      </p>
                    )}
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#12372A] mb-2.5">
                      Preferred Analytics Modules <span className="text-rose-700">*</span>
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
                      {FEATURES.map((feat) => {
                        const checked = selectedFeatures.includes(feat.id);
                        return (
                          <button
                            key={feat.id}
                            type="button"
                            onClick={() => toggleSelection(selectedFeatures, setSelectedFeatures, feat.id)}
                            aria-pressed={checked}
                            className={`flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-xs sm:text-sm font-medium transition-colors ${
                              checked
                                ? 'border-[#12372A] bg-[#D4F478] text-[#12372A]'
                                : 'border-[#12372A]/15 bg-[#F8F7F2] text-[#18231D] hover:bg-[#E6EDE5]'
                            }`}
                          >
                            <span>{feat.shortLabel}</span>
                            {checked && <Check className="h-4 w-4 shrink-0" aria-hidden="true" />}
                          </button>
                        );
                      })}
                    </div>
                    {stepErrors.features && (
                      <p role="alert" className="mt-2 flex items-center gap-1 text-xs font-medium text-rose-700">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        {stepErrors.features}
                      </p>
                    )}
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step-3"
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-6"
                >
                  <div>
                    <h2 className="font-display text-xl font-semibold text-[#18231D]">
                      Step 3: Review &amp; Launch Demonstration
                    </h2>
                    <p className="mt-1 text-sm text-[#44544B]">
                      Confirm your workspace preferences before launching the interactive dashboard.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 rounded-2xl border border-[#12372A]/15 bg-[#F8F7F2] p-5 text-sm">
                    <div>
                      <p className="font-mono text-[11px] uppercase text-[#5B6D63]">Applicant / Lead</p>
                      <p className="mt-1 font-semibold text-[#18231D]">{profile.fullName}</p>
                      <p className="text-xs text-[#44544B]">{profile.email}</p>
                    </div>
                    <div>
                      <p className="font-mono text-[11px] uppercase text-[#5B6D63]">Company &amp; Tier</p>
                      <p className="mt-1 font-semibold text-[#18231D]">{profile.company}</p>
                      <p className="text-xs font-medium text-[#12372A]">{profile.plan}</p>
                    </div>
                    <div className="sm:col-span-2 border-t border-[#12372A]/10 pt-4">
                      <p className="font-mono text-[11px] uppercase text-[#5B6D63] mb-2">
                        Selected Goals ({selectedGoals.length})
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {selectedGoals.map((gid) => {
                          const item = ONBOARDING_GOALS.find((g) => g.id === gid);
                          return (
                            <span
                              key={gid}
                              className="rounded-lg bg-[#E6EDE5] px-2.5 py-1 text-xs font-medium text-[#12372A]"
                            >
                              {item?.label}
                            </span>
                          );
                        })}
                      </div>
                    </div>
                    <div className="sm:col-span-2 border-t border-[#12372A]/10 pt-4">
                      <p className="font-mono text-[11px] uppercase text-[#5B6D63] mb-2">
                        Enabled Analytics Modules ({selectedFeatures.length})
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {selectedFeatures.map((fid) => {
                          const feat = FEATURES.find((f) => f.id === fid);
                          return (
                            <span
                              key={fid}
                              className="rounded-lg bg-[#D4F478] px-2.5 py-1 text-xs font-semibold text-[#12372A]"
                            >
                              {feat?.shortLabel}
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          )}

          {/* Step Navigation Controls */}
          {!completed && (
            <div className="mt-8 flex items-center justify-between border-t border-[#12372A]/10 pt-6">
              <button
                type="button"
                onClick={handlePrevious}
                disabled={step === 1}
                className="inline-flex items-center gap-2 rounded-xl border border-[#12372A]/20 px-4 py-2.5 text-sm font-semibold text-[#12372A] transition-colors hover:bg-[#E6EDE5] disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Previous
              </button>

              {step < 3 ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#12372A] px-6 py-2.5 text-sm font-semibold text-[#D4F478] transition-colors hover:bg-[#0C261D]"
                >
                  Next Step
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleComplete}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#D4F478] border border-[#12372A]/20 px-6 py-2.5 text-sm font-semibold text-[#12372A] transition-colors hover:bg-[#c8eb61]"
                >
                  Complete Demo Setup
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
