export type DepthTier = "fast" | "core" | "completionist";

export type MediumType = "Marvel" | "DC" | "Manga" | "Anime Jump";

export type NodeStatus = "unread" | "in_progress" | "completed";

export interface DigitalLink {
  platform: string;
  url: string;
}

export interface PhysicalEdition {
  title: string;
  format: string;
  priceEstimate: string;
  affiliateUrl: string;
}

export interface BaseReadingNodeData {
  id: string;
  title: string;
  issueRange: string;
  medium: MediumType;
  universeTag: string;
  minDepth: DepthTier;
  summary: string;
  whyItMatters: string;
  digitalLinks: DigitalLink[];
  physicalEdition?: PhysicalEdition;
}

export type ReadingNodeData = BaseReadingNodeData & {
  status: NodeStatus;
  spoilerHidden?: boolean;
  onCycleStatus?: (nodeId: string) => void;
} & Record<string, unknown>;

export interface TreeNodeDefinition {
  id: string;
  position: { x: number; y: number };
  data: BaseReadingNodeData;
}

export interface TreeEdgeDefinition {
  id: string;
  source: string;
  target: string;
  label?: string;
  edgeType: "main" | "branch" | "optional";
  minDepth: DepthTier;
}

export interface ReadingTree {
  slug: string;
  title: string;
  subtitle: string;
  primaryMedium: MediumType;
  nodes: TreeNodeDefinition[];
  edges: TreeEdgeDefinition[];
}

export const DEPTH_ORDER: Record<DepthTier, number> = {
  fast: 1,
  core: 2,
  completionist: 3,
};

export const DEPTH_LABELS: Record<
  DepthTier,
  { label: string; short: string; description: string }
> = {
  fast: {
    label: "Fast Track",
    short: "Fast",
    description: "Essential issues & chapters only",
  },
  core: {
    label: "Core Story",
    short: "Core",
    description: "Full main narrative & key arcs",
  },
  completionist: {
    label: "Completionist",
    short: "All",
    description: "All tie-ins, spin-offs & lore",
  },
};
