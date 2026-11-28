import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  AlertCircle,
  Send,
  ShieldAlert,
  RotateCcw,
  Mail,
  Clock,
} from 'lucide-react';
import { PRICING_PLANS } from '../data/landingData';
import { useAppState } from '../context/AppStateContext';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const INITIAL_ERRORS = {
  fullName: '',
  email: '',
  company: '',
  selectedPlan: '',
  message: '',
};

/**
 * Validated demo request form synchronized with shared plan state.
 * Explicitly informs visitors that submissions are simulated locally.
 */
export default function ContactSection({ nameInputRef, standalone = false }) {
  const { selectedPlan, setSelectedPlan, showToast } = useAppState();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    company: '',
    selectedPlan: selectedPlan || PRICING_PLANS[1].formValue,
    message: '',
  });
  const [errors, setErrors] = useState(INITIAL_ERRORS);
  const [submittedSummary, setSubmittedSummary] = useState(null);

  useEffect(() => {
    if (selectedPlan) {
      setFormData((prev) => ({ ...prev, selectedPlan }));
      setErrors((prev) => ({ ...prev, selectedPlan: '' }));
    }
  }, [selectedPlan]);

  const validateField = (field, value) => {
    const trimmed = value.trim();
    switch (field) {
      case 'fullName':
        if (!trimmed) return 'Full name is required.';
        if (trimmed.length < 2) return 'Please enter at least 2 characters.';
        return '';
      case 'email':
        if (!trimmed) return 'Email address is required.';
        if (!EMAIL_PATTERN.test(trimmed)) return 'Please enter a valid email address (e.g., alex@company.com).';
        return '';
      case 'company':
        if (!trimmed) return 'Company name is required.';
        return '';
      case 'selectedPlan':
        if (!trimmed) return 'Please select a plan.';
        return '';
      case 'message':
        if (!trimmed) return 'Please share a brief note about your analytics needs.';
        if (trimmed.length < 10) return 'Message must be at least 10 characters.';
        return '';
      default:
        return '';
    }
  };

  const handleChange = (field) => (event) => {
    const value = event.target.value;
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (field === 'selectedPlan') {
      setSelectedPlan(value);
    }
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: validateField(field, value) }));
    }
  };

  const handleBlur = (field) => () => {
    setErrors((prev) => ({ ...prev, [field]: validateField(field, formData[field]) }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const nextErrors = {
      fullName: validateField('fullName', formData.fullName),
      email: validateField('email', formData.email),
      company: validateField('company', formData.company),
      selectedPlan: validateField('selectedPlan', formData.selectedPlan),
      message: validateField('message', formData.message),
    };

    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) return;

    setSubmittedSummary({
      fullName: formData.fullName.trim(),
      email: formData.email.trim(),
      company: formData.company.trim(),
      selectedPlan: formData.selectedPlan,
    });
    showToast('Simulated demo request validated and recorded locally.');
  };

  const handleReset = () => {
    setSubmittedSummary(null);
    setErrors(INITIAL_ERRORS);
    setFormData((prev) => ({
      fullName: '',
      email: '',
      company: '',
      selectedPlan: prev.selectedPlan,
      message: '',
    }));
  };

  const inputBaseClass = (hasError) =>
    `w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-[#18231D] placeholder:text-[#73857B] transition-colors focus:outline-none focus:ring-2 ${
      hasError
        ? 'border-rose-600 focus:border-rose-600 focus:ring-rose-500/25'
        : 'border-[#12372A]/20 focus:border-[#12372A] focus:ring-[#12372A]/20'
    }`;

  return (
    <section
      id="contact"
      className={`${standalone ? 'py-12 sm:py-16' : 'py-20 sm:py-24'} bg-[#F8F7F2]`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
          {/* Editorial Info Column */}
          <div className="lg:col-span-5 rounded-3xl bg-[#12372A] p-7 sm:p-9 text-[#F8F7F2] flex flex-col justify-between">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#D4F478]/35 bg-[#D4F478]/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#D4F478]">
                Request a Demo
              </span>
              <h2 className="mt-5 font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                Explore InsightFlow AI with your team
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#C8D7CA]">
                Choose your preferred tier and complete this demonstration form to test instant client-side validation and plan synchronization.
              </p>

              <div className="mt-7 space-y-4 border-t border-white/15 pt-6 text-sm text-[#E6EDE5]">
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#D4F478]" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-white">Walkthrough Format</p>
                    <p className="text-xs text-[#C8D7CA]">20-minute tailored review of revenue &amp; cohort dashboards.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#D4F478]" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-white">Placeholder Contact</p>
                    <p className="text-xs text-[#C8D7CA]">demo@insightflow.example (no external transmission)</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Demonstration Form Notice */}
            <div className="mt-8 flex items-start gap-3 rounded-2xl border border-[#D4F478]/30 bg-[#0C261D] p-4 text-xs leading-relaxed text-[#E6EDE5]">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#D4F478]" aria-hidden="true" />
              <p>
                <strong className="text-[#D4F478]">Simulated Submission Notice:</strong> This is a front-end demonstration form. Validation runs locally in your browser and no personal information is transmitted or stored.
              </p>
            </div>
          </div>

          {/* Interactive Validated Form Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="lg:col-span-7 rounded-3xl border border-[#12372A]/15 bg-[#E6EDE5]/45 p-6 sm:p-8 lg:p-10"
          >
            {submittedSummary ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                role="status"
                aria-live="polite"
                className="flex h-full flex-col items-center justify-center rounded-2xl border border-[#12372A]/20 bg-white p-6 sm:p-8 text-center"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#D4F478] text-[#12372A]">
                  <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold text-[#18231D]">
                  Demo Request Recorded (Simulated)
                </h3>
                <p className="mt-2 max-w-md text-sm text-[#384940]">
                  Thank you, <strong className="text-[#12372A]">{submittedSummary.fullName}</strong>. Your{' '}
                  <strong className="text-[#12372A]">{submittedSummary.selectedPlan}</strong> inquiry for{' '}
                  <strong className="text-[#12372A]">{submittedSummary.company}</strong> passed all validation checks.
                </p>
                <p className="mt-2 font-mono text-xs text-[#5B6D63]">
                  Preview email: {submittedSummary.email} • No network request sent
                </p>

                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#12372A] px-5 py-2.5 text-sm font-semibold text-[#D4F478] transition-colors hover:bg-[#0C261D]"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  Submit Another Demo Request
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {/* Full Name */}
                  <div>
                    <label htmlFor="demo-full-name" className="block text-xs font-semibold text-[#18231D] mb-2">
                      Full Name <span className="text-rose-700">*</span>
                    </label>
                    <input
                      ref={nameInputRef}
                      id="demo-full-name"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      placeholder="Alex Morgan"
                      value={formData.fullName}
                      onChange={handleChange('fullName')}
                      onBlur={handleBlur('fullName')}
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? 'demo-full-name-error' : undefined}
                      className={inputBaseClass(Boolean(errors.fullName))}
                    />
                    {errors.fullName && (
                      <p id="demo-full-name-error" role="alert" className="mt-1.5 flex items-center gap-1 text-xs font-medium text-rose-700">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="demo-email" className="block text-xs font-semibold text-[#18231D] mb-2">
                      Email Address <span className="text-rose-700">*</span>
                    </label>
                    <input
                      id="demo-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="alex@northstar.example"
                      value={formData.email}
                      onChange={handleChange('email')}
                      onBlur={handleBlur('email')}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'demo-email-error' : undefined}
                      className={inputBaseClass(Boolean(errors.email))}
                    />
                    {errors.email && (
                      <p id="demo-email-error" role="alert" className="mt-1.5 flex items-center gap-1 text-xs font-medium text-rose-700">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {/* Company */}
                  <div>
                    <label htmlFor="demo-company" className="block text-xs font-semibold text-[#18231D] mb-2">
                      Company Name <span className="text-rose-700">*</span>
                    </label>
                    <input
                      id="demo-company"
                      name="company"
                      type="text"
                      autoComplete="organization"
                      placeholder="Northstar Analytics"
                      value={formData.company}
                      onChange={handleChange('company')}
                      onBlur={handleBlur('company')}
                      aria-invalid={Boolean(errors.company)}
                      aria-describedby={errors.company ? 'demo-company-error' : undefined}
                      className={inputBaseClass(Boolean(errors.company))}
                    />
                    {errors.company && (
                      <p id="demo-company-error" role="alert" className="mt-1.5 flex items-center gap-1 text-xs font-medium text-rose-700">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        {errors.company}
                      </p>
                    )}
                  </div>

                  {/* Selected Plan */}
                  <div>
                    <label htmlFor="demo-plan" className="block text-xs font-semibold text-[#18231D] mb-2">
                      Selected Plan <span className="text-rose-700">*</span>
                    </label>
                    <select
                      id="demo-plan"
                      name="selectedPlan"
                      value={formData.selectedPlan}
                      onChange={handleChange('selectedPlan')}
                      onBlur={handleBlur('selectedPlan')}
                      aria-invalid={Boolean(errors.selectedPlan)}
                      aria-describedby={errors.selectedPlan ? 'demo-plan-error' : undefined}
                      className={inputBaseClass(Boolean(errors.selectedPlan))}
                    >
                      {PRICING_PLANS.map((plan) => (
                        <option key={plan.id} value={plan.formValue}>
                          {plan.formValue}
                        </option>
                      ))}
                    </select>
                    {errors.selectedPlan && (
                      <p id="demo-plan-error" role="alert" className="mt-1.5 flex items-center gap-1 text-xs font-medium text-rose-700">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        {errors.selectedPlan}
                      </p>
                    )}
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="demo-message" className="block text-xs font-semibold text-[#18231D] mb-2">
                    Message <span className="text-rose-700">*</span>
                  </label>
                  <textarea
                    id="demo-message"
                    name="message"
                    rows={4}
                    placeholder="Share your data stack, key KPIs, or questions for our walkthrough..."
                    value={formData.message}
                    onChange={handleChange('message')}
                    onBlur={handleBlur('message')}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'demo-message-error' : undefined}
                    className={inputBaseClass(Boolean(errors.message))}
                  />
                  {errors.message && (
                    <p id="demo-message-error" role="alert" className="mt-1.5 flex items-center gap-1 text-xs font-medium text-rose-700">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-1">
                  <p className="text-xs text-[#44544B]">
                    Required fields are marked with <span className="text-rose-700">*</span>.
                  </p>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#12372A] px-6 py-3 text-sm font-semibold text-[#D4F478] transition-colors hover:bg-[#0C261D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#12372A]"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    Submit Demo Request
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
