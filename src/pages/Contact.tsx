import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { ArrowUpRight, Check, Copy, Mail, MapPin, Send } from 'lucide-react';
import PageTransition from '../components/UI/PageTransition';
import SectionHeader from '../components/UI/SectionHeader';
import { profileData } from '../data/profile';

const contactSchema = yup.object({
  name: yup.string().required('Please enter your name').min(2, 'Name is too short'),
  email: yup.string().email('Please enter a valid email address').required('Email is required'),
  organization: yup.string().default(''),
  topic: yup.string().required('Please select a topic'),
  message: yup
    .string()
    .required('Please enter a brief message')
    .min(10, 'Please include a bit more context (at least 10 characters)'),
});

type ContactFormValues = yup.InferType<typeof contactSchema>;

const Contact: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);
  const [preparedDraft, setPreparedDraft] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormValues>({
    resolver: yupResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      organization: '',
      topic: profileData.contact.inquiryTopics[0],
      message: '',
    },
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleCopyDraft = async () => {
    if (!preparedDraft) return;
    try {
      await navigator.clipboard.writeText(preparedDraft);
      setCopiedDraft(true);
      setTimeout(() => setCopiedDraft(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const onSubmit = (values: ContactFormValues) => {
    const subject = `[${values.topic}] Inquiry from ${values.name}`;
    const bodyLines = [
      `Name: ${values.name}`,
      `Email: ${values.email}`,
      values.organization ? `Organization: ${values.organization}` : null,
      `Topic: ${values.topic}`,
      '',
      values.message,
    ].filter((line): line is string => line !== null);

    const formattedText = `${subject}\n\n${bodyLines.join('\n')}`;
    setPreparedDraft(formattedText);

    const mailtoUrl = `mailto:${profileData.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
    window.location.href = mailtoUrl;
  };

  return (
    <PageTransition>
      {/* Header */}
      <section className="pt-12 pb-16 sm:pt-20 sm:pb-20">
        <div className="editorial-container">
          <SectionHeader
            eyebrow={profileData.contact.eyebrow}
            title={profileData.contact.title}
            lead={profileData.contact.lead}
          />
        </div>
      </section>

      {/* Main Split */}
      <section className="border-t border-hairline py-16 sm:py-20">
        <div className="editorial-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Direct Channels */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-2">
                <span className="font-mono text-xs text-accent font-medium">01</span>
                <h2 className="font-serif text-2xl font-normal text-ink">Direct Channels</h2>
              </div>

              <div className="divide-y divide-hairline border-y border-hairline">
                {/* Email */}
                <div className="py-5 space-y-2">
                  <p className="eyebrow-label">Email</p>
                  <div className="flex items-center justify-between gap-3">
                    <a
                      href={`mailto:${profileData.email}`}
                      className="inline-flex items-center gap-2 text-base font-medium text-ink hover:text-accent transition-colors break-all"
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

                {/* LinkedIn */}
                <div className="py-5 space-y-2">
                  <p className="eyebrow-label">LinkedIn</p>
                  <a
                    href={profileData.links.linkedin.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-base font-medium text-ink hover:text-accent transition-colors"
                  >
                    <span>{profileData.links.linkedin.handle}</span>
                    <ArrowUpRight size={15} strokeWidth={1.75} />
                  </a>
                </div>

                {/* GitHub */}
                <div className="py-5 space-y-2">
                  <p className="eyebrow-label">GitHub</p>
                  <a
                    href={profileData.links.github.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-base font-medium text-ink hover:text-accent transition-colors"
                  >
                    <span>{profileData.links.github.handle}</span>
                    <ArrowUpRight size={15} strokeWidth={1.75} />
                  </a>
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

            {/* Inquiry Composer */}
            <div className="lg:col-span-7">
              <div className="border border-hairline bg-surface rounded-lg p-7 sm:p-10 space-y-6">
                <div className="space-y-1.5">
                  <span className="font-mono text-xs text-accent font-medium">02</span>
                  <h2 className="font-serif text-2xl font-normal text-ink">Write a Note</h2>
                  <p className="text-sm text-slateInk leading-relaxed">
                    Compose an inquiry below to launch an email draft with structured context.
                  </p>
                </div>

                {preparedDraft ? (
                  <div className="border border-hairline bg-canvas rounded-md p-6 space-y-4">
                    <div className="space-y-1">
                      <p className="font-serif text-xl text-ink">Email draft prepared</p>
                      <p className="text-sm text-slateInk leading-relaxed">
                        Your mail client should open with this message addressed to{' '}
                        <span className="font-mono text-ink">{profileData.email}</span>. If it did not open automatically, copy the formatted note below.
                      </p>
                    </div>

                    <pre className="p-4 rounded border border-hairline bg-surface text-xs font-mono text-slateInk whitespace-pre-wrap overflow-x-auto">
                      {preparedDraft}
                    </pre>

                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={handleCopyDraft}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-navy-900 dark:bg-ink text-white dark:text-navy-950 text-sm font-medium hover:bg-accent dark:hover:bg-accent dark:hover:text-white transition-colors"
                      >
                        {copiedDraft ? <Check size={14} /> : <Copy size={14} />}
                        <span>{copiedDraft ? 'Copied draft' : 'Copy formatted note'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setPreparedDraft(null);
                          reset();
                        }}
                        className="px-4 py-2 rounded-md border border-hairline text-sm text-slateInk hover:text-ink hover:border-hairlineStrong transition-colors"
                      >
                        Write another message
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="contact-name" className="block text-sm font-medium text-ink mb-1.5">
                          Name <span className="text-accent">*</span>
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          {...register('name')}
                          placeholder="Your name"
                          className="w-full px-3.5 py-2.5 rounded-md border border-hairline bg-canvas text-sm text-ink placeholder:text-warmGrey focus:border-accent focus:outline-none transition-colors"
                        />
                        {errors.name && (
                          <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                            {errors.name.message}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="contact-email" className="block text-sm font-medium text-ink mb-1.5">
                          Email <span className="text-accent">*</span>
                        </label>
                        <input
                          id="contact-email"
                          type="email"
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
                      </div>

                      <div>
                        <label htmlFor="contact-topic" className="block text-sm font-medium text-ink mb-1.5">
                          Topic <span className="text-accent">*</span>
                        </label>
                        <select
                          id="contact-topic"
                          {...register('topic')}
                          className="w-full px-3.5 py-2.5 rounded-md border border-hairline bg-canvas text-sm text-ink focus:border-accent focus:outline-none transition-colors"
                        >
                          {profileData.contact.inquiryTopics.map((topic) => (
                            <option key={topic} value={topic}>
                              {topic}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact-message" className="block text-sm font-medium text-ink mb-1.5">
                        Message <span className="text-accent">*</span>
                      </label>
                      <textarea
                        id="contact-message"
                        rows={5}
                        {...register('message')}
                        placeholder="Share a brief note on what you are working on or what you would like to discuss..."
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
                        className="inline-flex items-center gap-2.5 px-5 py-3 rounded-md bg-navy-900 dark:bg-ink text-white dark:text-navy-950 text-sm font-medium hover:bg-accent dark:hover:bg-accent dark:hover:text-white transition-colors"
                      >
                        <Send size={15} strokeWidth={1.75} />
                        <span>Prepare Email Draft</span>
                      </button>

                      <span className="text-xs text-warmGrey font-mono">
                        Or connect via LinkedIn
                      </span>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
};

export default Contact;
