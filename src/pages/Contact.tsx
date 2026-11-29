import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import {
  AlertCircle,
  ArrowUpRight,
  Building2,
  Check,
  CheckCircle2,
  Copy,
  Info,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import PageTransition from '../components/UI/PageTransition';
import SectionHeader from '../components/UI/SectionHeader';
import NetworkingSection from '../components/UI/NetworkingSection';
import PortfolioLinkBar from '../components/UI/PortfolioLinkBar';
import { profileData, INQUIRY_TOPICS } from '../data/profile';
import { companyData } from '../data/company';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

type InquiryTopic = (typeof INQUIRY_TOPICS)[number];

function isInquiryTopic(value: string | null): value is InquiryTopic {
  return value !== null && (INQUIRY_TOPICS as readonly string[]).includes(value);
}

const contactSchema = yup.object({
  fullName: yup
    .string()
    .required('Full name is required')
    .trim()
    .min(2, 'Please enter at least 2 characters')
    .max(120, 'Name must be 120 characters or fewer'),
  email: yup
    .string()
    .required('Email address is required')
    .trim()
    .email('Please enter a valid email address')
    .max(254, 'Email address is too long'),
  organization: yup
    .string()
    .default('')
    .trim()
    .max(160, 'Organization must be 160 characters or fewer'),
  topic: yup
    .mixed<InquiryTopic>()
    .required('Please select a topic')
    .oneOf([...INQUIRY_TOPICS], 'Please select a valid topic'),
  message: yup
    .string()
    .required('Message is required')
    .trim()
    .min(10, 'Please include at least 10 characters')
    .max(4000, 'Message must be 4000 characters or fewer'),
  companyWebsite: yup.string().default(''),
});

type ContactFormValues = yup.InferType<typeof contactSchema>;

interface DeliverySuccessState {
  id: string;
  timestamp: string;
  topic: string;
}

const Contact: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [deliverySuccess, setDeliverySuccess] = useState<DeliverySuccessState | null>(null);
  const [deliveryError, setDeliveryError] = useState<string | null>(null);
  const [copiedFallback, setCopiedFallback] = useState(false);
  const [lastSubmittedPayload, setLastSubmittedPayload] = useState<ContactFormValues | null>(null);

  const isStaticGitHubPages =
    typeof window !== 'undefined' && window.location.hostname.endsWith('.github.io');

  useDocumentMeta({
    title: `Contact — ${profileData.name} (${profileData.designation})`,
    description: profileData.contact.lead,
    canonicalPath: '/contact',
  });

  const requestedTopic = searchParams.get('topic');
  const initialTopic: InquiryTopic = isInquiryTopic(requestedTopic)
    ? requestedTopic
    : INQUIRY_TOPICS[0];

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormValues>({
    resolver: yupResolver(contactSchema),
    defaultValues: {
      fullName: '',
      email: '',
      organization: '',
      topic: initialTopic,
      message: '',
      companyWebsite: '',
    },
  });

  useEffect(() => {
    if (isInquiryTopic(requestedTopic)) {
      setValue('topic', requestedTopic);
    }
  }, [requestedTopic, setValue]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  const buildMailtoHref = (values: ContactFormValues) => {
    const subject = `[Portfolio Enquiry] - ${values.topic}`;
    const body = [
      `Full Name: ${values.fullName}`,
      `Email Address: ${values.email}`,
      values.organization ? `Organization: ${values.organization}` : null,
      `Topic: ${values.topic}`,
      '',
      values.message,
    ]
      .filter((line): line is string => line !== null)
      .join('\n');
    return `mailto:${profileData.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  const handleCopyFallback = async () => {
    if (!lastSubmittedPayload) return;
    const text = [
      `Subject: [Portfolio Enquiry] - ${lastSubmittedPayload.topic}`,
      `To: ${profileData.email}`,
      `Full Name: ${lastSubmittedPayload.fullName}`,
      `Email Address: ${lastSubmittedPayload.email}`,
      lastSubmittedPayload.organization
        ? `Organization: ${lastSubmittedPayload.organization}`
        : null,
      '',
      lastSubmittedPayload.message,
    ]
      .filter((line): line is string => line !== null)
      .join('\n');

    try {
      await navigator.clipboard.writeText(text);
      setCopiedFallback(true);
      setTimeout(() => setCopiedFallback(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  const onSubmit = async (values: ContactFormValues) => {
    setDeliveryError(null);
    setDeliverySuccess(null);
    setLastSubmittedPayload(values);

    if (isStaticGitHubPages) {
      setDeliveryError(
        `GitHub Pages static hosting does not run the server-side email endpoint. Please email ${profileData.email} directly using the buttons below.`
      );
      return;
    }

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          fullName: values.fullName,
          email: values.email,
          organization: values.organization,
          topic: values.topic,
          message: values.message,
          companyWebsite: values.companyWebsite,
        }),
      });

      let data: { ok?: boolean; id?: string; timestamp?: string; error?: string } | null = null;
      const contentType = response.headers.get('content-type') || '';
      if (contentType.includes('application/json')) {
        data = (await response.json()) as {
          ok?: boolean;
          id?: string;
          timestamp?: string;
          error?: string;
        };
      }

      if (response.ok && data?.ok === true && data.id) {
        setDeliverySuccess({
          id: data.id,
          timestamp: data.timestamp || new Date().toISOString(),
          topic: values.topic,
        });
        reset();
        return;
      }

      if (response.status === 404 || response.status === 405) {
        setDeliveryError(
          `The server-side email API is unavailable on static hosting. Please write directly to ${profileData.email} using the options below.`
        );
        return;
      }

      setDeliveryError(
        data?.error ||
          `Unable to deliver your enquiry automatically (status ${response.status}). Please email ${profileData.email} directly.`
      );
    } catch {
      setDeliveryError(
        `Could not reach the email delivery endpoint. Please email ${profileData.email} directly using the option below.`
      );
    }
  };

  return (
    <PageTransition>
      {/* Header */}
      <section className="pt-12 pb-16 sm:pt-20 sm:pb-20">
        <div className="editorial-container space-y-8">
          <SectionHeader
            eyebrow={profileData.contact.eyebrow}
            title={profileData.contact.title}
            lead={profileData.contact.lead}
          />
          <PortfolioLinkBar />
        </div>
      </section>

      {/* Direct Channels + Write a Note Form */}
      <section className="border-t border-hairline py-16 sm:py-20">
        <div className="editorial-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Direct Contact Details */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-2">
                <span className="font-mono text-xs text-accent font-medium">01</span>
                <h2 className="font-serif text-2xl font-normal text-ink">Direct Contact</h2>
              </div>

              <div className="divide-y divide-hairline border-y border-hairline">
                {/* Founder & Enquiries Email */}
                <div className="py-5 space-y-2.5">
                  <p className="eyebrow-label">Co-Founder &amp; Enquiries Email</p>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <a
                      href={`mailto:${profileData.email}`}
                      className="inline-flex items-center gap-2 text-sm sm:text-base font-medium text-ink hover:text-accent transition-colors break-words"
                    >
                      <Mail size={16} strokeWidth={1.75} className="shrink-0 text-warmGrey" />
                      <span>{profileData.email}</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-hairline rounded bg-surface text-xs font-mono text-slateInk hover:border-accent hover:text-accent transition-colors shrink-0"
                    >
                      {copiedEmail ? <Check size={12} /> : <Copy size={12} />}
                      <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                </div>

                {/* Company Details */}
                <div className="py-5 space-y-2">
                  <p className="eyebrow-label">Co-Founder · Company</p>
                  <p className="inline-flex items-center gap-2 text-base text-ink font-medium">
                    <Building2 size={16} strokeWidth={1.75} className="text-warmGrey" />
                    <span>{companyData.legalName}</span>
                  </p>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slateInk">
                    <a
                      href={companyData.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:text-accent transition-colors"
                    >
                      <span>portaiengineers.com</span>
                      <ArrowUpRight size={13} />
                    </a>
                    <a
                      href={`mailto:${companyData.email}`}
                      className="hover:text-accent transition-colors"
                    >
                      {companyData.email}
                    </a>
                  </div>
                </div>

                {/* Location */}
                <div className="py-5 space-y-2">
                  <p className="eyebrow-label">Location</p>
                  <p className="inline-flex items-center gap-2 text-base text-ink">
                    <MapPin size={16} strokeWidth={1.75} className="text-warmGrey" />
                    <span>{profileData.location}</span>
                  </p>
                  <p className="text-sm text-warmGrey leading-relaxed">
                    {profileData.contact.availabilityNote}
                  </p>
                </div>
              </div>
            </div>

            {/* Write a Note Contact Form */}
            <div className="lg:col-span-7">
              <div className="border border-hairline bg-surface rounded-lg p-7 sm:p-10 space-y-6">
                <div className="space-y-1.5">
                  <span className="font-mono text-xs text-accent font-medium">02</span>
                  <h2 className="font-serif text-2xl font-normal text-ink">
                    {profileData.contact.writeANoteTitle}
                  </h2>
                  <p className="text-sm text-slateInk leading-relaxed">
                    {profileData.contact.writeANoteSubtitle}
                  </p>
                </div>

                <div className="border border-hairline bg-canvas rounded-md px-4 py-3 flex items-start gap-2.5 text-xs text-slateInk leading-relaxed">
                  <Info size={15} className="text-accent shrink-0 mt-0.5" />
                  <span>
                    Automated email delivery requires the accompanying serverless backend (`/api/contact` with Resend credentials). On static GitHub Pages hosting, direct email via{' '}
                    <a
                      href={`mailto:${profileData.email}`}
                      className="text-ink underline underline-offset-2 hover:text-accent"
                    >
                      {profileData.email}
                    </a>{' '}
                    should be used.
                  </span>
                </div>

                {deliverySuccess ? (
                  <div
                    role="status"
                    className="border border-accent/30 bg-accent-soft rounded-md p-6 space-y-4"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        size={20}
                        strokeWidth={1.75}
                        className="text-accent shrink-0 mt-0.5"
                      />
                      <div className="space-y-1.5">
                        <h3 className="font-serif text-xl text-ink">Note delivered</h3>
                        <p className="text-sm text-slateInk leading-relaxed">
                          Your enquiry regarding{' '}
                          <strong className="text-ink">{deliverySuccess.topic}</strong> has been
                          accepted by the email provider for delivery to{' '}
                          <span className="font-mono text-ink">{profileData.email}</span>.
                        </p>
                        <p className="font-mono text-[11px] text-warmGrey pt-1">
                          Reference: {deliverySuccess.id} · {deliverySuccess.timestamp}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setDeliverySuccess(null)}
                      className="px-4 py-2 rounded-md border border-hairline bg-surface text-sm text-ink hover:border-accent hover:text-accent transition-colors"
                    >
                      Send another note
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
                    {deliveryError && (
                      <div
                        role="alert"
                        className="border border-red-300 dark:border-red-900/60 bg-red-50/70 dark:bg-red-950/30 rounded-md p-4 space-y-3"
                      >
                        <div className="flex items-start gap-2.5 text-sm text-red-800 dark:text-red-300">
                          <AlertCircle size={17} className="shrink-0 mt-0.5" />
                          <span>{deliveryError}</span>
                        </div>
                        {lastSubmittedPayload && (
                          <div className="flex flex-wrap items-center gap-3 pl-6">
                            <a
                              href={buildMailtoHref(lastSubmittedPayload)}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-hairlineStrong bg-surface text-xs font-medium text-ink hover:border-accent hover:text-accent transition-colors"
                            >
                              <Mail size={13} />
                              <span>Open in email client</span>
                            </a>
                            <button
                              type="button"
                              onClick={handleCopyFallback}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-hairline bg-surface text-xs font-mono text-slateInk hover:border-accent hover:text-accent transition-colors"
                            >
                              {copiedFallback ? <Check size={12} /> : <Copy size={12} />}
                              <span>{copiedFallback ? 'Copied message' : 'Copy message'}</span>
                            </button>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Honeypot field for automated spam filtering */}
                    <div className="sr-only" aria-hidden="true">
                      <label htmlFor="companyWebsite">Leave this field empty</label>
                      <input
                        id="companyWebsite"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        {...register('companyWebsite')}
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="contact-fullName"
                          className="block text-sm font-medium text-ink mb-1.5"
                        >
                          Full Name <span className="text-accent">*</span>
                        </label>
                        <input
                          id="contact-fullName"
                          type="text"
                          required
                          {...register('fullName')}
                          placeholder="Your full name"
                          className="w-full px-3.5 py-2.5 rounded-md border border-hairline bg-canvas text-sm text-ink placeholder:text-warmGrey focus:border-accent focus:outline-none transition-colors"
                        />
                        {errors.fullName && (
                          <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                            {errors.fullName.message}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-sm font-medium text-ink mb-1.5"
                        >
                          Email Address <span className="text-accent">*</span>
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          {...register('email')}
                          placeholder="you@company.com"
                          className="w-full px-3.5 py-2.5 rounded-md border border-hairline bg-canvas text-sm text-ink placeholder:text-warmGrey focus:border-accent focus:outline-none transition-colors"
                        />
                        {errors.email && (
                          <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                            {errors.email.message}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="contact-organization"
                          className="block text-sm font-medium text-ink mb-1.5"
                        >
                          Organization
                        </label>
                        <input
                          id="contact-organization"
                          type="text"
                          {...register('organization')}
                          placeholder="Company or venture (optional)"
                          className="w-full px-3.5 py-2.5 rounded-md border border-hairline bg-canvas text-sm text-ink placeholder:text-warmGrey focus:border-accent focus:outline-none transition-colors"
                        />
                        {errors.organization && (
                          <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                            {errors.organization.message}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-topic"
                          className="block text-sm font-medium text-ink mb-1.5"
                        >
                          Topic <span className="text-accent">*</span>
                        </label>
                        <select
                          id="contact-topic"
                          required
                          {...register('topic')}
                          className="w-full px-3.5 py-2.5 rounded-md border border-hairline bg-canvas text-sm text-ink focus:border-accent focus:outline-none transition-colors"
                        >
                          {INQUIRY_TOPICS.map((topic) => (
                            <option key={topic} value={topic}>
                              {topic}
                            </option>
                          ))}
                        </select>
                        {errors.topic && (
                          <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                            {errors.topic.message}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-sm font-medium text-ink mb-1.5"
                      >
                        Message <span className="text-accent">*</span>
                      </label>
                      <textarea
                        id="contact-message"
                        rows={5}
                        required
                        {...register('message')}
                        placeholder="Share brief context on the partnership, engineering requirement, or topic you would like to discuss..."
                        className="w-full px-3.5 py-2.5 rounded-md border border-hairline bg-canvas text-sm text-ink placeholder:text-warmGrey focus:border-accent focus:outline-none resize-y transition-colors"
                      />
                      {errors.message && (
                        <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                          {errors.message.message}
                        </p>
                      )}
                    </div>

                    <div className="pt-1 flex flex-wrap items-center justify-between gap-4">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="inline-flex items-center gap-2.5 px-5 py-3 rounded-md bg-navy-900 dark:bg-ink text-white dark:text-navy-950 text-sm font-medium hover:bg-accent dark:hover:bg-accent dark:hover:text-white disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
                      >
                        <Send size={15} strokeWidth={1.75} />
                        <span>{isSubmitting ? 'Sending...' : 'Send Note'}</span>
                      </button>

                      <span className="text-xs text-warmGrey font-mono">
                        Target: {profileData.email}
                      </span>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dedicated Professional Networking Section */}
      <NetworkingSection indexLabel="03" />
    </PageTransition>
  );
};

export default Contact;
