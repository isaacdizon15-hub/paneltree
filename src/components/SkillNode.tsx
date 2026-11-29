"use client";

import React, { memo } from "react";
import { Handle, Position, type NodeProps, type Node } from "@xyflow/react";
import { Check, Clock, Circle, EyeOff } from "lucide-react";
import { ReadingNodeData, NodeStatus } from "@/types/tree";

type SkillFlowNode = Node<ReadingNodeData, "skillNode">;

const MEDIUM_STYLES: Record<string, string> = {
  Marvel: "bg-[#e11d48]/15 text-[#fb7185] border-[#e11d48]/30",
  DC: "bg-[#2563eb]/15 text-[#60a5fa] border-[#2563eb]/30",
  Manga: "bg-[#d97706]/15 text-[#fbbf24] border-[#d97706]/30",
  "Anime Jump": "bg-[#059669]/15 text-[#34d399] border-[#059669]/30",
};

const STATUS_META: Record<
  NodeStatus,
  { label: string; border: string; badge: string; Icon: typeof Check }
> = {
  unread: {
    label: "Unread",
    border: "border-[#2a2e38] hover:border-[#434959]",
    badge: "bg-[#1f232d] text-[#9ca3af] hover:text-[#f3f1ec]",
    Icon: Circle,
  },
  in_progress: {
    label: "Reading",
    border: "border-[#d97706]/60 hover:border-[#f59e0b]",
    badge: "bg-[#d97706]/20 text-[#fbbf24]",
    Icon: Clock,
  },
  completed: {
    label: "Done",
    border: "border-[#10b981]/60 hover:border-[#34d399]",
    badge: "bg-[#10b981]/20 text-[#34d399]",
    Icon: Check,
  },
};

function SkillNodeComponent({ data, selected }: NodeProps<SkillFlowNode>) {
  const statusMeta = STATUS_META[data.status];
  const StatusIcon = statusMeta.Icon;
  const mediumStyle =
    MEDIUM_STYLES[data.medium] ??
    "bg-[#2a2e38] text-[#d1d5db] border-[#3b404e]";

  const isCompleted = data.status === "completed";
  const isSpoilerHidden = Boolean(data.spoilerHidden && data.status === "unread");

  return (
    <div
      className={`group relative w-[272px] rounded-xl border bg-[#15171c] p-3.5 shadow-[0_10px_28px_rgba(0,0,0,0.45)] transition-all duration-150 ${
        statusMeta.border
      } ${selected ? "ring-2 ring-[#f3f1ec]/70" : ""} ${
        isCompleted ? "bg-[#131917]" : ""
      }`}
    >
      <Handle
        type="target"
        position={Position.Top}
        className="!h-2.5 !w-2.5 !border-2 !border-[#0d0e11] !bg-[#525866]"
      />

      {/* Top row: Medium badge + Universe tag + Status toggle */}
      <div className="mb-2 flex items-center justify-between gap-1.5">
        <div className="flex items-center gap-1.5 min-w-0">
          <span
            className={`inline-flex shrink-0 items-center rounded border px-1.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider ${mediumStyle}`}
          >
            {data.medium}
          </span>
          <span className="truncate font-mono text-[10px] text-[#8b91a0]">
            {data.universeTag}
          </span>
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            data.onCycleStatus?.(data.id);
          }}
          title="Click to cycle status (Unread → Reading → Done)"
          className={`inline-flex shrink-0 items-center gap-1 rounded-md px-2 py-0.5 font-mono text-[10px] font-medium transition-colors ${statusMeta.badge}`}
        >
          <StatusIcon className="h-3 w-3" />
          {statusMeta.label}
        </button>
      </div>

      {/* Title */}
      <div className="relative">
        <h3
          className={`font-display text-[14px] font-semibold leading-snug text-[#f3f1ec] transition-all ${
            isSpoilerHidden ? "select-none blur-[5px]" : ""
          }`}
        >
          {data.title}
        </h3>
        {isSpoilerHidden && (
          <div className="pointer-events-none absolute inset-0 flex items-center gap-1 font-mono text-[10px] text-[#9ca3af]">
            <EyeOff className="h-3 w-3" />
            <span>Spoiler-shielded (click to inspect)</span>
          </div>
        )}
      </div>

      {/* Issue / Chapter Range */}
      <p className="mt-1.5 truncate font-mono text-[11px] text-[#9ca3af]">
        {data.issueRange}
      </p>

      {/* Bottom tier indicator */}
      <div className="mt-2.5 flex items-center justify-between border-t border-[#22252e] pt-2 font-mono text-[10px] text-[#6b7280]">
        <span className="uppercase tracking-wider">
          {data.minDepth === "fast"
            ? "★ Fast Track"
            : data.minDepth === "core"
            ? "◆ Core Story"
            : "◇ Completionist"}
        </span>
        <span className="text-[#8b91a0] group-hover:text-[#f3f1ec] transition-colors">
          Details →
        </span>
      </div>

      <Handle
        type="source"
        position={Position.Bottom}
        className="!h-2.5 !w-2.5 !border-2 !border-[#0d0e11] !bg-[#525866]"
      />
    </div>
  );
}

export const SkillNode = memo(SkillNodeComponent);
