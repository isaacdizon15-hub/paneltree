"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  GitBranch,
  EyeOff,
  Eye,
  Zap,
  RotateCcw,
  Plus,
} from "lucide-react";
import { SAMPLE_TREES } from "@/data/trees";
import {
  BaseReadingNodeData,
  DEPTH_LABELS,
  DEPTH_ORDER,
  DepthTier,
  NodeStatus,
  ReadingNodeData,
  ReadingTree,
} from "@/types/tree";
import { SkillTreeCanvas } from "@/components/SkillTreeCanvas";
import { NodeDetailDrawer } from "@/components/NodeDetailDrawer";
import { ProModal } from "@/components/ProModal";
import { AddNodeModal } from "@/components/AddNodeModal";

const STORAGE_KEY = "paneltree_progress_v1";
const CUSTOM_TREES_KEY = "paneltree_custom_trees_v1";
const DEPTH_TIERS: DepthTier[] = ["fast", "core", "completionist"];

function nextStatus(current: NodeStatus): NodeStatus {
  if (current === "unread") return "in_progress";
  if (current === "in_progress") return "completed";
  return "unread";
}

export default function HomePage() {
  const [trees, setTrees] = useState<ReadingTree[]>(SAMPLE_TREES);
  const [activeTreeSlug, setActiveTreeSlug] = useState<string>(
    SAMPLE_TREES[0].slug
  );
  const [depth, setDepth] = useState<DepthTier>("core");
  const [spoilerShield, setSpoilerShield] = useState<boolean>(false);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [proModalOpen, setProModalOpen] = useState<boolean>(false);
  const [addNodeOpen, setAddNodeOpen] = useState<boolean>(false);
  const [progressByTree, setProgressByTree] = useState<
    Record<string, Record<string, NodeStatus>>
  >({});

  // Load saved progress & custom tree edits from localStorage
  useEffect(() => {
    try {
      const rawProgress = localStorage.getItem(STORAGE_KEY);
      if (rawProgress) {
        setProgressByTree(JSON.parse(rawProgress));
      }
      const rawTrees = localStorage.getItem(CUSTOM_TREES_KEY);
      if (rawTrees) {
        const parsed = JSON.parse(rawTrees) as ReadingTree[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setTrees(parsed);
        }
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const persistProgress = useCallback(
    (next: Record<string, Record<string, NodeStatus>>) => {
      setProgressByTree(next);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
    },
    []
  );

  const persistTrees = useCallback((next: ReadingTree[]) => {
    setTrees(next);
    try {
      localStorage.setItem(CUSTOM_TREES_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  }, []);

  const activeTree = useMemo(
    () => trees.find((t) => t.slug === activeTreeSlug) ?? trees[0],
    [trees, activeTreeSlug]
  );

  const activeProgressMap = useMemo(
    () => progressByTree[activeTree.slug] ?? {},
    [progressByTree, activeTree.slug]
  );

  const handleCycleStatus = useCallback(
    (nodeId: string) => {
      const current = activeProgressMap[nodeId] ?? "unread";
      const updated = nextStatus(current);
      persistProgress({
        ...progressByTree,
        [activeTree.slug]: {
          ...activeProgressMap,
          [nodeId]: updated,
        },
      });
    },
    [activeProgressMap, activeTree.slug, persistProgress, progressByTree]
  );

  const handleSetStatus = useCallback(
    (nodeId: string, status: NodeStatus) => {
      persistProgress({
        ...progressByTree,
        [activeTree.slug]: {
          ...activeProgressMap,
          [nodeId]: status,
        },
      });
    },
    [activeProgressMap, activeTree.slug, persistProgress, progressByTree]
  );

  const handleAddNode = useCallback(
    (nodeData: BaseReadingNodeData, connectFromId: string | null) => {
      const parentNode = activeTree.nodes.find((n) => n.id === connectFromId);
      const maxY = activeTree.nodes.reduce(
        (acc, n) => Math.max(acc, n.position.y),
        0
      );
      const pos = parentNode
        ? { x: parentNode.position.x + 290, y: parentNode.position.y + 180 }
        : { x: 300, y: maxY + 190 };

      const updatedTrees = trees.map((t) => {
        if (t.slug !== activeTree.slug) return t;
        return {
          ...t,
          nodes: [
            ...t.nodes,
            {
              id: nodeData.id,
              position: pos,
              data: nodeData,
            },
          ],
          edges: connectFromId
            ? [
                ...t.edges,
                {
                  id: `edge-${connectFromId}-${nodeData.id}`,
                  source: connectFromId,
                  target: nodeData.id,
                  edgeType: "branch" as const,
                  minDepth: nodeData.minDepth,
                },
              ]
            : t.edges,
        };
      });

      persistTrees(updatedTrees);
      setSelectedNodeId(nodeData.id);
    },
    [activeTree, trees, persistTrees]
  );

  const handleResetTreeProgress = useCallback(() => {
    const next = { ...progressByTree };
    delete next[activeTree.slug];
    persistProgress(next);
  }, [activeTree.slug, persistProgress, progressByTree]);

  const visibleNodes = useMemo(
    () =>
      activeTree.nodes.filter(
        (n) => DEPTH_ORDER[n.data.minDepth] <= DEPTH_ORDER[depth]
      ),
    [activeTree.nodes, depth]
  );

  const completedCount = useMemo(
    () =>
      visibleNodes.filter(
        (n) => activeProgressMap[n.id] === "completed"
      ).length,
    [visibleNodes, activeProgressMap]
  );

  const completionPct =
    visibleNodes.length > 0
      ? Math.round((completedCount / visibleNodes.length) * 100)
      : 0;

  const selectedNodeData: ReadingNodeData | null = useMemo(() => {
    if (!selectedNodeId) return null;
    const found = activeTree.nodes.find((n) => n.id === selectedNodeId);
    if (!found) return null;
    return {
      ...found.data,
      status: activeProgressMap[found.id] ?? "unread",
    };
  }, [selectedNodeId, activeTree.nodes, activeProgressMap]);

  return (
    <div className="flex h-screen w-full flex-col overflow-hidden bg-[#07090f]">
      {/* Top Navigation */}
      <header className="z-20 flex flex-wrap items-center justify-between gap-3 border-b border-[#232b3e] bg-[#0f131d]/90 px-4 py-3 backdrop-blur-md sm:px-6">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#e11d48] text-white">
              <GitBranch className="h-4 w-4" />
            </div>
            <h1 className="font-display text-lg font-bold tracking-tight text-[#f3f1ec]">
              PanelTree
            </h1>
          </div>

          {/* Multiverse Tree Switcher */}
          <nav
            aria-label="Reading trees"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-[#232b3e] bg-[#090c14] p-1"
          >
            {trees.map((tree) => {
              const isSelected = tree.slug === activeTree.slug;
              const shortLabel =
                tree.slug === "spider-man-secret-wars"
                  ? "Spider-Man"
                  : tree.slug === "dc-batman-multiverse"
                  ? "Batman / DC"
                  : tree.slug === "jujutsu-kaisen"
                  ? "Jujutsu Kaisen"
                  : tree.slug === "chainsaw-man-fujimoto"
                  ? "Chainsaw Man"
                  : tree.title;
              return (
                <button
                  key={tree.slug}
                  type="button"
                  onClick={() => {
                    setActiveTreeSlug(tree.slug);
                    setSelectedNodeId(null);
                  }}
                  className={`rounded-lg px-3 py-1.5 font-mono text-xs font-medium transition-colors ${
                    isSelected
                      ? "bg-[#1e293b] text-[#f3f1ec]"
                      : "text-[#8b91a0] hover:text-[#f3f1ec]"
                  }`}
                >
                  {shortLabel}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Depth Slider + Add Node + Spoiler Shield + Pro */}
        <div className="flex flex-wrap items-center gap-2.5">
          {/* 3-Step Depth Slider */}
          <div
            role="group"
            aria-label="Reading depth slider"
            className="flex items-center gap-1 rounded-xl border border-[#2a2e38] bg-[#101216] p-1"
          >
            {DEPTH_TIERS.map((tier) => {
              const active = depth === tier;
              return (
                <button
                  key={tier}
                  type="button"
                  onClick={() => setDepth(tier)}
                  title={DEPTH_LABELS[tier].description}
                  className={`rounded-lg px-3 py-1.5 font-mono text-xs font-medium transition-colors ${
                    active
                      ? "bg-[#e11d48] text-white"
                      : "text-[#8b91a0] hover:text-[#f3f1ec]"
                  }`}
                >
                  {DEPTH_LABELS[tier].label}
                </button>
              );
            })}
          </div>

          {/* Add Custom Node */}
          <button
            type="button"
            onClick={() => setAddNodeOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#2a2e38] bg-[#101216] px-3 py-1.5 font-mono text-xs font-medium text-[#f3f1ec] transition-colors hover:border-[#4b5162]"
            title="Add a custom arc or issue to this tree"
          >
            <Plus className="h-3.5 w-3.5 text-[#10b981]" />
            <span>Add Node</span>
          </button>

          {/* Spoiler Shield */}
          <button
            type="button"
            onClick={() => setSpoilerShield((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 font-mono text-xs font-medium transition-colors ${
              spoilerShield
                ? "border-[#d97706] bg-[#d97706]/15 text-[#fbbf24]"
                : "border-[#2a2e38] bg-[#101216] text-[#9ca3af] hover:text-[#f3f1ec]"
            }`}
            title="Blur titles of unread nodes to prevent spoilers"
          >
            {spoilerShield ? (
              <EyeOff className="h-3.5 w-3.5" />
            ) : (
              <Eye className="h-3.5 w-3.5" />
            )}
            <span>Spoiler Shield</span>
          </button>

          {/* Upgrade to Pro */}
          <button
            type="button"
            onClick={() => setProModalOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#2a2e38] bg-[#1c1f27] px-3 py-1.5 font-mono text-xs font-semibold text-[#f3f1ec] transition-colors hover:border-[#e11d48]"
          >
            <Zap className="h-3.5 w-3.5 text-[#fbbf24]" />
            <span>Pro ($6/mo)</span>
          </button>
        </div>
      </header>

      {/* Sub-header HUD: Title, Progress Bar & Legend */}
      <div className="z-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#1f222b] bg-[#111318] px-4 py-2.5 sm:px-6">
        <div className="min-w-0">
          <p className="truncate font-display text-sm font-semibold text-[#f3f1ec]">
            {activeTree.title}
          </p>
          <p className="truncate text-xs text-[#8b91a0]">
            {activeTree.subtitle} •{" "}
            <span className="font-mono text-[#c9cdd6]">
              {visibleNodes.length} nodes
            </span>{" "}
            in {DEPTH_LABELS[depth].label}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          {/* Edge Legend */}
          <div className="hidden items-center gap-4 font-mono text-[11px] text-[#8b91a0] lg:flex">
            <span className="flex items-center gap-1.5">
              <span className="inline-block h-0.5 w-4 bg-[#6b7280]" />
              Main Path
            </span>
            <span className="flex items-center gap-1.5">
              <span className="inline-block h-0.5 w-4 bg-[#e11d48]" />
              Branch / Reboot
            </span>
            <span className="flex items-center gap-1.5">
              <span className="inline-block h-0.5 w-4 border-t border-dashed border-[#6b7280]" />
              Optional Lore
            </span>
          </div>

          {/* Progress Bar */}
          <div className="flex items-center gap-3">
            <div className="w-36 sm:w-44">
              <div className="mb-1 flex items-center justify-between font-mono text-[11px]">
                <span className="text-[#9ca3af]">
                  {completedCount}/{visibleNodes.length} done
                </span>
                <span className="font-semibold text-[#10b981]">
                  {completionPct}%
                </span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#22252e]">
                <div
                  className="h-full rounded-full bg-[#10b981] transition-all duration-300"
                  style={{ width: `${completionPct}%` }}
                />
              </div>
            </div>

            {completedCount > 0 && (
              <button
                type="button"
                onClick={handleResetTreeProgress}
                title="Reset progress for this tree"
                className="rounded-lg border border-[#2a2e38] bg-[#15171c] p-1.5 text-[#8b91a0] hover:text-[#f3f1ec]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main Interactive Skill-Tree Canvas */}
      <main className="relative flex-1 overflow-hidden">
        <SkillTreeCanvas
          tree={activeTree}
          depth={depth}
          progressMap={activeProgressMap}
          spoilerShield={spoilerShield}
          selectedNodeId={selectedNodeId}
          onSelectNode={(id) => setSelectedNodeId(id)}
          onCycleStatus={handleCycleStatus}
        />

        <NodeDetailDrawer
          node={selectedNodeData}
          onClose={() => setSelectedNodeId(null)}
          onSetStatus={handleSetStatus}
        />
      </main>

      <ProModal open={proModalOpen} onClose={() => setProModalOpen(false)} />
      <AddNodeModal
        open={addNodeOpen}
        existingNodes={activeTree.nodes}
        onClose={() => setAddNodeOpen(false)}
        onAddNode={handleAddNode}
      />
    </div>
  );
}
