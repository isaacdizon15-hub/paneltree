"use client";

import React from "react";
import {
  X,
  Check,
  Clock,
  Circle,
  ExternalLink,
  BookOpen,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import { NodeStatus, ReadingNodeData } from "@/types/tree";

interface NodeDetailDrawerProps {
  node: ReadingNodeData | null;
  onClose: () => void;
  onSetStatus: (nodeId: string, status: NodeStatus) => void;
}

const STATUS_OPTIONS: {
  value: NodeStatus;
  label: string;
  Icon: typeof Check;
  activeClass: string;
}[] = [
  {
    value: "unread",
    label: "Unread",
    Icon: Circle,
    activeClass: "border-[#525866] bg-[#222630] text-[#f3f1ec]",
  },
  {
    value: "in_progress",
    label: "Reading",
    Icon: Clock,
    activeClass: "border-[#d97706] bg-[#d97706]/20 text-[#fbbf24]",
  },
  {
    value: "completed",
    label: "Completed",
    Icon: Check,
    activeClass: "border-[#10b981] bg-[#10b981]/20 text-[#34d399]",
  },
];

export function NodeDetailDrawer({
  node,
  onClose,
  onSetStatus,
}: NodeDetailDrawerProps) {
  if (!node) return null;

  return (
    <aside
      aria-label="Reading node details"
      className="fixed inset-y-0 right-0 z-40 flex w-full max-w-md flex-col border-l border-[#2a2e38] bg-[#15171c] shadow-2xl"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3 border-b border-[#22252e] px-5 py-4">
        <div className="min-w-0">
          <div className="flex items-center gap-2 font-mono text-[11px] text-[#9ca3af]">
            <span className="uppercase tracking-wider text-[#fb7185]">
              {node.medium}
            </span>
            <span>•</span>
            <span>{node.universeTag}</span>
          </div>
          <h2 className="mt-1 font-display text-lg font-bold leading-snug text-[#f3f1ec]">
            {node.title}
          </h2>
          <p className="mt-0.5 font-mono text-xs text-[#9ca3af]">
            {node.issueRange}
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close drawer"
          className="rounded-lg border border-[#2a2e38] bg-[#1c1f27] p-1.5 text-[#9ca3af] transition-colors hover:text-[#f3f1ec]"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Body */}
      <div className="flex-1 space-y-6 overflow-y-auto px-5 py-5">
        {/* Progress Status */}
        <div>
          <label className="mb-2 block font-mono text-[11px] uppercase tracking-wider text-[#8b91a0]">
            Your Progress
          </label>
          <div className="grid grid-cols-3 gap-2">
            {STATUS_OPTIONS.map(({ value, label, Icon, activeClass }) => {
              const isActive = node.status === value;
              return (
                <button
                  key={value}
                  type="button"
                  onClick={() => onSetStatus(node.id, value)}
                  className={`flex items-center justify-center gap-1.5 rounded-lg border px-2.5 py-2 font-mono text-xs font-medium transition-colors ${
                    isActive
                      ? activeClass
                      : "border-[#2a2e38] bg-[#101216] text-[#8b91a0] hover:border-[#3c414f] hover:text-[#f3f1ec]"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Synopsis */}
        <div>
          <h3 className="mb-1.5 font-mono text-[11px] uppercase tracking-wider text-[#8b91a0]">
            Synopsis
          </h3>
          <p className="text-sm leading-relaxed text-[#d1d5db]">
            {node.summary}
          </p>
        </div>

        {/* Why It Matters */}
        <div className="rounded-xl border border-[#2a2e38] bg-[#101216] p-3.5">
          <div className="mb-1 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#fbbf24]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Why It Matters</span>
          </div>
          <p className="text-xs leading-relaxed text-[#c9cdd6]">
            {node.whyItMatters}
          </p>
        </div>

        {/* Digital Reading Links */}
        <div>
          <h3 className="mb-2 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#8b91a0]">
            <BookOpen className="h-3.5 w-3.5" />
            <span>Where to Read Digitally</span>
          </h3>
          <div className="space-y-2">
            {node.digitalLinks.map((link) => (
              <a
                key={link.platform}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-lg border border-[#2a2e38] bg-[#1c1f27] px-3.5 py-2.5 text-sm font-medium text-[#f3f1ec] transition-colors hover:border-[#4b5162] hover:bg-[#232731]"
              >
                <span>{link.platform}</span>
                <ExternalLink className="h-3.5 w-3.5 text-[#9ca3af]" />
              </a>
            ))}
          </div>
        </div>

        {/* Physical Edition (Affiliate Revenue Card) */}
        {node.physicalEdition && (
          <div>
            <h3 className="mb-2 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#8b91a0]">
              <ShoppingBag className="h-3.5 w-3.5" />
              <span>Physical Collected Edition</span>
            </h3>
            <a
              href={node.physicalEdition.affiliateUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-xl border border-[#2a2e38] bg-[#101216] p-3.5 transition-colors hover:border-[#e11d48]/50"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-display text-sm font-semibold text-[#f3f1ec]">
                    {node.physicalEdition.title}
                  </p>
                  <p className="mt-0.5 font-mono text-xs text-[#9ca3af]">
                    {node.physicalEdition.format} • Est.{" "}
                    {node.physicalEdition.priceEstimate}
                  </p>
                </div>
                <span className="shrink-0 rounded-md bg-[#e11d48] px-2.5 py-1 font-mono text-[11px] font-semibold text-white">
                  Buy
                </span>
              </div>
            </a>
          </div>
        )}
      </div>
    </aside>
  );
}
