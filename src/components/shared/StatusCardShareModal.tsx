import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Check, Copy, Download, Share2, Sparkles, X } from 'lucide-react';
import {
  buildStatusCardShareText,
  downloadStatusCardPng,
  IslamicStatusCardPayload,
  RenderedStatusCardResult,
  renderIslamicStatusCardPng,
  shareStatusCardNativeOrDownload,
} from '../../services/statusCardShareService';
import { triggerLightHaptic, triggerSuccessHaptic } from '../../services/hapticsService';

interface StatusCardShareModalProps {
  payload: IslamicStatusCardPayload | null;
  onClose: () => void;
  onToast?: (msg: string) => void;
}

export const StatusCardShareModal: React.FC<StatusCardShareModalProps> = ({
  payload,
  onClose,
  onToast,
}) => {
  const [rendered, setRendered] = useState<RenderedStatusCardResult | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!payload) {
      setRendered(null);
      return;
    }
    let cancelled = false;
    setCopied(false);
    void renderIslamicStatusCardPng(payload).then((res) => {
      if (!cancelled) setRendered(res);
    });
    return () => {
      cancelled = true;
    };
  }, [payload]);

  if (!payload || typeof document === 'undefined') return null;

  const handleShare = async () => {
    if (!rendered) return;
    void triggerSuccessHaptic();
    const outcome = await shareStatusCardNativeOrDownload(payload, rendered);
    if (outcome === 'downloaded') {
      onToast?.('Status card PNG saved! Ready to post on WhatsApp Status or Story.');
    } else if (outcome === 'copied') {
      onToast?.('Status text copied! Paste on WhatsApp or Instagram.');
    } else {
      onToast?.('Status card ready to share!');
    }
  };

  const handleDownload = () => {
    if (!rendered?.dataUrl) return;
    void triggerLightHaptic();
    if (downloadStatusCardPng(rendered.dataUrl, rendered.fileName)) {
      onToast?.('Saved high-res Status Card PNG to your device.');
    }
  };

  const handleCopyText = async () => {
    void triggerLightHaptic();
    try {
      await navigator.clipboard?.writeText(buildStatusCardShareText(payload));
      setCopied(true);
      onToast?.('Arabic & translation copied for WhatsApp / Instagram.');
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      onToast?.('Could not access clipboard on this browser.');
    }
  };

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Share Islamic Status Card"
      className="fixed inset-0 z-[99] w-screen h-dvh max-h-dvh bg-black/75 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
    >
      <div className="w-full max-w-sm rounded-[28px] bg-[var(--bg-surface)] border border-[#DFB958]/60 p-4 shadow-2xl space-y-3.5 my-auto">
        <div className="flex items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#14532D] dark:text-[#FDE68A]">
            <Sparkles className="w-4 h-4 text-amber-500 shrink-0" />
            <span>WhatsApp &amp; Story Status Card</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Status Card Preview"
            className="w-10 h-10 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-primary)]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* High-DPI Generated Preview */}
        <div className="rounded-2xl overflow-hidden border border-[#DFB958]/40 bg-[#062314] aspect-[4/5] w-full flex items-center justify-center">
          {rendered?.dataUrl ? (
            <img
              src={rendered.dataUrl}
              alt={`${payload.title} Islamic Status Card Preview`}
              className="w-full h-full object-contain"
            />
          ) : (
            <p className="text-xs font-bold text-[#FDE68A]">Preparing Status Card…</p>
          )}
        </div>

        {/* Primary Share CTA */}
        <button
          type="button"
          disabled={!rendered}
          onClick={() => void handleShare()}
          className="w-full min-h-[48px] px-4 rounded-2xl bg-gradient-to-b from-[#FDE073] via-[#F5B935] to-[#E5A31E] text-[#112A1E] text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition disabled:opacity-60"
        >
          <Share2 className="w-4 h-4" />
          <span>Share to WhatsApp / Story</span>
        </button>

        {/* Secondary Actions: Save PNG + Copy Text */}
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            disabled={!rendered?.dataUrl}
            onClick={handleDownload}
            className="min-h-[44px] px-3 rounded-2xl bg-[#14532D] text-[#FDE68A] text-xs font-extrabold inline-flex items-center justify-center gap-1.5 active:scale-95 transition disabled:opacity-60"
          >
            <Download className="w-4 h-4" />
            <span>Save PNG</span>
          </button>
          <button
            type="button"
            onClick={() => void handleCopyText()}
            className="min-h-[44px] px-3 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--text-primary)] text-xs font-extrabold inline-flex items-center justify-center gap-1.5 active:scale-95 transition"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Copied ✓' : 'Copy Text'}</span>
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};
