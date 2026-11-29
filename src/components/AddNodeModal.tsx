"use client";

import React, { useState } from "react";
import { X, Plus } from "lucide-react";
import {
  BaseReadingNodeData,
  DepthTier,
  MediumType,
  TreeNodeDefinition,
} from "@/types/tree";

interface AddNodeModalProps {
  open: boolean;
  existingNodes: TreeNodeDefinition[];
  onClose: () => void;
  onAddNode: (
    node: BaseReadingNodeData,
    connectFromId: string | null
  ) => void;
}

export function AddNodeModal({
  open,
  existingNodes,
  onClose,
  onAddNode,
}: AddNodeModalProps) {
  const [title, setTitle] = useState("");
  const [issueRange, setIssueRange] = useState("");
  const [medium, setMedium] = useState<MediumType>("Marvel");
  const [universeTag, setUniverseTag] = useState("Main Canon");
  const [minDepth, setMinDepth] = useState<DepthTier>("core");
  const [summary, setSummary] = useState("");
  const [whyItMatters, setWhyItMatters] = useState("");
  const [connectFromId, setConnectFromId] = useState<string>(
    existingNodes[existingNodes.length - 1]?.id ?? ""
  );

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !issueRange.trim()) return;

    const id = `custom-${Date.now()}`;
    onAddNode(
      {
        id,
        title: title.trim(),
        issueRange: issueRange.trim(),
        medium,
        universeTag: universeTag.trim() || "Custom",
        minDepth,
        summary:
          summary.trim() || "Custom reading arc added to your skill tree.",
        whyItMatters:
          whyItMatters.trim() || "Part of your personalized reading order.",
        digitalLinks: [],
      },
      connectFromId || null
    );

    setTitle("");
    setIssueRange("");
    setSummary("");
    setWhyItMatters("");
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Add reading node"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
    >
      <form
        onSubmit={handleSubmit}
        className="relative w-full max-w-lg rounded-2xl border border-[#2a2e38] bg-[#15171c] p-6 shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 rounded-lg border border-[#2a2e38] bg-[#1c1f27] p-1.5 text-[#9ca3af] hover:text-[#f3f1ec]"
        >
          <X className="h-4 w-4" />
        </button>

        <h2 className="font-display text-xl font-bold text-[#f3f1ec]">
          Add Node to Skill Tree
        </h2>
        <p className="mt-1 text-xs text-[#9ca3af]">
          Customize your reading path with any comic run, manga arc, or anime
          jump point.
        </p>

        <div className="mt-4 space-y-3.5">
          <div>
            <label className="mb-1 block font-mono text-[11px] uppercase text-[#8b91a0]">
              Arc / Volume Title *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Daredevil: Born Again"
              className="w-full rounded-lg border border-[#2a2e38] bg-[#101216] px-3 py-2 text-sm text-[#f3f1ec] placeholder-[#525866] focus:border-[#e11d48] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block font-mono text-[11px] uppercase text-[#8b91a0]">
                Issues / Chapters *
              </label>
              <input
                type="text"
                required
                value={issueRange}
                onChange={(e) => setIssueRange(e.target.value)}
                placeholder="e.g. #227–233 or Ch. 1–45"
                className="w-full rounded-lg border border-[#2a2e38] bg-[#101216] px-3 py-2 text-sm text-[#f3f1ec] placeholder-[#525866] focus:border-[#e11d48] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block font-mono text-[11px] uppercase text-[#8b91a0]">
                Medium
              </label>
              <select
                value={medium}
                onChange={(e) => setMedium(e.target.value as MediumType)}
                className="w-full rounded-lg border border-[#2a2e38] bg-[#101216] px-3 py-2 text-sm text-[#f3f1ec] focus:border-[#e11d48] focus:outline-none"
              >
                <option value="Marvel">Marvel</option>
                <option value="DC">DC</option>
                <option value="Manga">Manga</option>
                <option value="Anime Jump">Anime Jump</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block font-mono text-[11px] uppercase text-[#8b91a0]">
                Depth Tier
              </label>
              <select
                value={minDepth}
                onChange={(e) => setMinDepth(e.target.value as DepthTier)}
                className="w-full rounded-lg border border-[#2a2e38] bg-[#101216] px-3 py-2 text-sm text-[#f3f1ec] focus:border-[#e11d48] focus:outline-none"
              >
                <option value="fast">Fast Track</option>
                <option value="core">Core Story</option>
                <option value="completionist">Completionist</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block font-mono text-[11px] uppercase text-[#8b91a0]">
                Connect From
              </label>
              <select
                value={connectFromId}
                onChange={(e) => setConnectFromId(e.target.value)}
                className="w-full rounded-lg border border-[#2a2e38] bg-[#101216] px-3 py-2 text-sm text-[#f3f1ec] focus:border-[#e11d48] focus:outline-none"
              >
                <option value="">(Root / No parent)</option>
                {existingNodes.map((n) => (
                  <option key={n.id} value={n.id}>
                    {n.data.title}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="mb-1 block font-mono text-[11px] uppercase text-[#8b91a0]">
              Universe / Arc Tag
            </label>
            <input
              type="text"
              value={universeTag}
              onChange={(e) => setUniverseTag(e.target.value)}
              placeholder="e.g. Earth-616, Spin-Off, Main Canon"
              className="w-full rounded-lg border border-[#2a2e38] bg-[#101216] px-3 py-2 text-sm text-[#f3f1ec] placeholder-[#525866] focus:border-[#e11d48] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block font-mono text-[11px] uppercase text-[#8b91a0]">
              Short Synopsis
            </label>
            <textarea
              rows={2}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="Quick summary of this arc..."
              className="w-full rounded-lg border border-[#2a2e38] bg-[#101216] px-3 py-2 text-sm text-[#f3f1ec] placeholder-[#525866] focus:border-[#e11d48] focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-5 flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-[#2a2e38] bg-[#101216] px-4 py-2 text-xs font-medium text-[#9ca3af] hover:text-[#f3f1ec]"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#e11d48] px-4 py-2 font-display text-xs font-semibold text-white hover:bg-[#be123c]"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Node
          </button>
        </div>
      </form>
    </div>
  );
}
