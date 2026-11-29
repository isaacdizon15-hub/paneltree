"use client";

import React, { useEffect, useMemo } from "react";
import {
  ReactFlow,
  ReactFlowProvider,
  Background,
  BackgroundVariant,
  Controls,
  MiniMap,
  MarkerType,
  useReactFlow,
  type Node,
  type Edge,
} from "@xyflow/react";
import {
  DEPTH_ORDER,
  DepthTier,
  NodeStatus,
  ReadingNodeData,
  ReadingTree,
} from "@/types/tree";
import { SkillNode } from "./SkillNode";

interface SkillTreeCanvasProps {
  tree: ReadingTree;
  depth: DepthTier;
  progressMap: Record<string, NodeStatus>;
  spoilerShield: boolean;
  selectedNodeId: string | null;
  onSelectNode: (nodeId: string) => void;
  onCycleStatus: (nodeId: string) => void;
}

const nodeTypes = {
  skillNode: SkillNode,
};

function InnerCanvas({
  tree,
  depth,
  progressMap,
  spoilerShield,
  selectedNodeId,
  onSelectNode,
  onCycleStatus,
}: SkillTreeCanvasProps) {
  const { fitView } = useReactFlow();
  const maxDepthRank = DEPTH_ORDER[depth];

  const visibleNodeIds = useMemo(() => {
    const ids = new Set<string>();
    for (const node of tree.nodes) {
      if (DEPTH_ORDER[node.data.minDepth] <= maxDepthRank) {
        ids.add(node.id);
      }
    }
    return ids;
  }, [tree.nodes, maxDepthRank]);

  const flowNodes: Node<ReadingNodeData>[] = useMemo(() => {
    return tree.nodes
      .filter((n) => visibleNodeIds.has(n.id))
      .map((n) => ({
        id: n.id,
        type: "skillNode",
        position: n.position,
        selected: n.id === selectedNodeId,
        data: {
          ...n.data,
          status: progressMap[n.id] ?? "unread",
          spoilerHidden: spoilerShield,
          onCycleStatus,
        },
      }));
  }, [
    tree.nodes,
    visibleNodeIds,
    selectedNodeId,
    progressMap,
    spoilerShield,
    onCycleStatus,
  ]);

  const flowEdges: Edge[] = useMemo(() => {
    return tree.edges
      .filter(
        (e) =>
          DEPTH_ORDER[e.minDepth] <= maxDepthRank &&
          visibleNodeIds.has(e.source) &&
          visibleNodeIds.has(e.target)
      )
      .map((e) => {
        const stroke =
          e.edgeType === "branch"
            ? "#06b6d4"
            : e.edgeType === "optional"
            ? "#475569"
            : "#94a3b8";

        return {
          id: e.id,
          source: e.source,
          target: e.target,
          label: e.label,
          type: "smoothstep",
          animated: e.edgeType === "branch",
          style: {
            stroke,
            strokeWidth: e.edgeType === "main" ? 2 : 1.75,
            strokeDasharray: e.edgeType === "optional" ? "5 5" : undefined,
          },
          markerEnd: {
            type: MarkerType.ArrowClosed,
            color: stroke,
            width: 16,
            height: 16,
          },
        };
      });
  }, [tree.edges, maxDepthRank, visibleNodeIds]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fitView({ padding: 0.2, duration: 300 });
    }, 40);
    return () => clearTimeout(timer);
  }, [tree.slug, depth, fitView]);

  return (
    <ReactFlow
      nodes={flowNodes}
      edges={flowEdges}
      nodeTypes={nodeTypes}
      onNodeClick={(_, node) => onSelectNode(node.id)}
      fitView
      fitViewOptions={{ padding: 0.2 }}
      minZoom={0.3}
      maxZoom={1.5}
      proOptions={{ hideAttribution: true }}
    >
      <Background
        variant={BackgroundVariant.Dots}
        gap={34}
        size={1}
        color="rgba(148, 163, 184, 0.16)"
      />
      <Controls showInteractive={false} />
      <MiniMap
        pannable
        zoomable
        nodeColor={(node) => {
          const data = node.data as ReadingNodeData | undefined;
          if (data?.status === "completed") return "#10b981";
          if (data?.status === "in_progress") return "#f59e0b";
          return "#232b3e";
        }}
        maskColor="rgba(7, 9, 15, 0.78)"
      />
    </ReactFlow>
  );
}

export function SkillTreeCanvas(props: SkillTreeCanvasProps) {
  return (
    <div className="space-starfield h-full w-full">
      <ReactFlowProvider>
        <InnerCanvas {...props} />
      </ReactFlowProvider>
    </div>
  );
}
