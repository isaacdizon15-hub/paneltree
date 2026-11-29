"use client";

import React from "react";
import { X, Check, Zap } from "lucide-react";

interface ProModalProps {
  open: boolean;
  onClose: () => void;
}

const PRO_FEATURES = [
  "Track unlimited active reading trees (Free tier includes 3)",
  "Fork & customize any official Marvel, DC, or Manga skill tree",
  "Chrome Extension auto-sync for Marvel Unlimited, DCUI & MANGA Plus",
  "Release & Omnibus price-drop alerts on your tracked paths",
  "Exportable 'Year in Comics' completion cards",
];

export function ProModal({ open, onClose }: ProModalProps) {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Upgrade to PanelTree Pro"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
    >
      <div className="relative w-full max-w-md rounded-2xl border border-[#2a2e38] bg-[#15171c] p-6 shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 rounded-lg border border-[#2a2e38] bg-[#1c1f27] p-1.5 text-[#9ca3af] hover:text-[#f3f1ec]"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="mb-3 inline-flex items-center gap-1.5 rounded-md bg-[#e11d48]/15 px-2.5 py-1 font-mono text-xs font-semibold text-[#fb7185]">
          <Zap className="h-3.5 w-3.5" />
          <span>PanelTree Pro</span>
        </div>

        <h2 className="font-display text-2xl font-bold text-[#f3f1ec]">
          Master Every Universe
        </h2>
        <p className="mt-1.5 text-sm text-[#9ca3af]">
          Built for dedicated comic & manga readers who want zero friction across
          platforms.
        </p>

        <div className="mt-5 flex items-baseline gap-1.5 border-y border-[#22252e] py-4">
          <span className="font-display text-3xl font-bold text-[#f3f1ec]">
            $6
          </span>
          <span className="font-mono text-xs text-[#9ca3af]">
            / month • or $49/year
          </span>
        </div>

        <ul className="mt-5 space-y-2.5">
          {PRO_FEATURES.map((feat) => (
            <li
              key={feat}
              className="flex items-start gap-2.5 text-sm text-[#d1d5db]"
            >
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#10b981]" />
              <span>{feat}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-col gap-2">
          <button
            type="button"
            onClick={onClose}
            className="w-full rounded-xl bg-[#e11d48] px-4 py-2.5 font-display text-sm font-semibold text-white transition-colors hover:bg-[#be123c]"
          >
            Connect Stripe Checkout (Coming Soon)
          </button>
          <button
            type="button"
            onClick={onClose}
            className="w-full rounded-xl border border-[#2a2e38] bg-[#101216] px-4 py-2 text-xs font-medium text-[#9ca3af] hover:text-[#f3f1ec]"
          >
            Continue with Free Tier
          </button>
        </div>
      </div>
    </div>
  );
}
