export const ROOM_STYLES = [
  {
    id: "minimal",
    label: "Minimal",
    description: "Clean lines, uncluttered surfaces, and soft neutral contrast."
  },
  {
    id: "modern",
    label: "Modern",
    description: "Sharp silhouettes, balanced lighting, and polished finishes."
  },
  {
    id: "gaming",
    label: "Gaming Setup",
    description: "Focused lighting zones, tech-forward accents, and strong atmosphere."
  },
  {
    id: "cozy",
    label: "Cozy",
    description: "Warm textures, layered fabrics, and inviting lighting."
  },
  {
    id: "scandinavian",
    label: "Scandinavian",
    description: "Light wood, airy spacing, and calm natural tones."
  }
] as const;

export type RoomStyleId = (typeof ROOM_STYLES)[number]["id"];

export type UploadAsset = {
  tempAssetId: string;
  fileName: string;
  mimeType: "image/jpeg" | "image/png";
  sizeBytes: number;
};

export type SceneAnalysis = {
  surfaces: Array<"walls" | "floor" | "ceiling">;
  furniture: string[];
  layoutNotes: string[];
  confidence: "low" | "medium" | "high";
};

export type RedesignRequest = {
  sourceAssets: UploadAsset[];
  style: RoomStyleId;
  customPrompt?: string;
  exportFormat: "png" | "pdf";
};

export type RedesignResult = {
  requestId: string;
  status: "planned" | "processing" | "completed" | "failed";
  style: RoomStyleId;
  analysis: SceneAnalysis;
  promptSummary: string;
  previewUrl: string | null;
  suggestions: string[];
  exportFormat: "png" | "pdf";
};

export type ApiErrorPayload = {
  code: string;
  message: string;
  retryable: boolean;
};
