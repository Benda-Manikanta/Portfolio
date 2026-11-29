import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, Globe, Mail, Share2 } from 'lucide-react';
import { profileData } from '../../data/profile';

interface PortfolioLinkBarProps {
  variant?: 'card' | 'compact';
}

const PortfolioLinkBar: React.FC<PortfolioLinkBarProps> = ({ variant = 'card' }) => {
  const [copiedKey, setCopiedKey] = useState<'link' | 'instagram' | 'share' | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const publicUrl = profileData.publicPortfolioUrl;
  const { title, text } = profileData.shareMeta;

  const markCopied = (key: 'link' | 'instagram' | 'share', message: string) => {
    setCopiedKey(key);
    setStatusMessage(message);
    setTimeout(() => {
      setCopiedKey(null);
    }, 2400);
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(publicUrl);
      markCopied('link', `Copied ${publicUrl}`);
    } catch {
      setStatusMessage('Clipboard permission unavailable. Please copy the link manually.');
    }
  };

  const handleCopyInstagram = async () => {
    try {
      await navigator.clipboard.writeText(publicUrl);
      markCopied(
        'instagram',
        'Copied link for Instagram bio, story link sticker, or direct message.'
      );
    } catch {
      setStatusMessage('Clipboard permission unavailable.');
    }
  };

  const handleSharePortfolio = async () => {
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({ title, text, url: publicUrl });
        setStatusMessage('Share sheet opened.');
        return;
      } catch (err) {
        if ((err as Error)?.name === 'AbortError') {
          return;
        }
      }
    }

    try {
      await navigator.clipboard.writeText(publicUrl);
      markCopied('share', `Link copied to clipboard for sharing: ${publicUrl}`);
    } catch {
      setStatusMessage('Unable to open share dialog or copy link.');
    }
  };

  const linkedInShareHref = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
    publicUrl
  )}`;
  const whatsappShareHref = `https://wa.me/?text=${encodeURIComponent(`${text} ${publicUrl}`)}`;
  const emailShareHref = `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(
    `${text}\n\n${publicUrl}`
  )}`;

  if (variant === 'compact') {
    return (
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <a
            href={publicUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-hairlineStrong bg-surface text-xs font-medium text-ink hover:border-accent hover:text-accent transition-colors"
          >
            <span>View Portfolio</span>
            <ArrowUpRight size={13} strokeWidth={1.75} />
          </a>

          <button
            type="button"
            onClick={handleCopyLink}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-hairline bg-surface text-xs font-mono text-slateInk hover:border-accent hover:text-accent transition-colors"
          >
            {copiedKey === 'link' ? <Check size={12} /> : <Copy size={12} />}
            <span>{copiedKey === 'link' ? 'Copied Link' : 'Copy Portfolio Link'}</span>
          </button>

          <button
            type="button"
            onClick={handleSharePortfolio}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-hairline bg-surface text-xs font-mono text-slateInk hover:border-accent hover:text-accent transition-colors"
          >
            {copiedKey === 'share' ? <Check size={12} /> : <Share2 size={12} />}
            <span>{copiedKey === 'share' ? 'Link Copied' : 'Share Portfolio'}</span>
          </button>
        </div>

        <p className="font-mono text-[11px] text-warmGrey break-all">{publicUrl}</p>

        {statusMessage && (
          <p role="status" className="text-[11px] font-mono text-accent leading-relaxed">
            {statusMessage}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="border border-hairline bg-surface rounded-lg p-5 sm:p-6 space-y-4">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2">
            <Globe size={14} strokeWidth={1.75} className="text-accent" />
            <span className="eyebrow-label text-ink">Public Portfolio Link</span>
          </div>
          <a
            href={publicUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="block font-mono text-xs sm:text-[13px] text-ink hover:text-accent transition-colors break-all"
          >
            {publicUrl}
          </a>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <a
            href={publicUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-navy-900 dark:bg-ink text-white dark:text-navy-950 text-xs font-medium hover:bg-accent dark:hover:bg-accent dark:hover:text-white transition-colors"
          >
            <span>View Portfolio</span>
            <ArrowUpRight size={13} strokeWidth={1.75} />
          </a>

          <button
            type="button"
            onClick={handleCopyLink}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-hairlineStrong bg-canvas text-xs font-mono text-ink hover:border-accent hover:text-accent transition-colors"
          >
            {copiedKey === 'link' ? <Check size={13} /> : <Copy size={13} />}
            <span>{copiedKey === 'link' ? 'Copied' : 'Copy Portfolio Link'}</span>
          </button>

          <button
            type="button"
            onClick={handleSharePortfolio}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-hairline bg-canvas text-xs font-mono text-slateInk hover:border-accent hover:text-accent transition-colors"
          >
            {copiedKey === 'share' ? <Check size={13} /> : <Share2 size={13} />}
            <span>{copiedKey === 'share' ? 'Copied' : 'Share Portfolio'}</span>
          </button>
        </div>
      </div>

      {/* Share Destinations */}
      <div className="pt-3 border-t border-hairline flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
          <span className="eyebrow-label">Share via</span>
          <a
            href={linkedInShareHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-slateInk hover:text-accent transition-colors font-medium"
          >
            <span>LinkedIn</span>
            <ArrowUpRight size={12} />
          </a>
          <a
            href={whatsappShareHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-slateInk hover:text-accent transition-colors font-medium"
          >
            <span>WhatsApp</span>
            <ArrowUpRight size={12} />
          </a>
          <a
            href={emailShareHref}
            className="inline-flex items-center gap-1 text-slateInk hover:text-accent transition-colors font-medium"
          >
            <Mail size={12} />
            <span>Email</span>
          </a>
          <button
            type="button"
            onClick={handleCopyInstagram}
            className="inline-flex items-center gap-1 text-slateInk hover:text-accent transition-colors font-medium"
          >
            {copiedKey === 'instagram' ? <Check size={12} /> : <Copy size={12} />}
            <span>
              {copiedKey === 'instagram' ? 'Copied for Instagram' : 'Copy Link (Instagram)'}
            </span>
          </button>
        </div>

        {statusMessage && (
          <p role="status" className="text-xs font-mono text-accent">
            {statusMessage}
          </p>
        )}
      </div>
    </div>
  );
};

export default PortfolioLinkBar;
