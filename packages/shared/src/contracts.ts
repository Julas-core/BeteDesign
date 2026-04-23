export const ROOM_STYLE_IDS = [
  "minimal",
  "modern",
  "gaming",
  "cozy",
  "scandinavian"
] as const;

export const EXPORT_FORMATS = ["png", "pdf"] as const;
export const SUPPORTED_IMAGE_MIME_TYPES = ["image/jpeg", "image/png"] as const;
export const MAX_UPLOAD_IMAGES = 4;
export const DEFAULT_API_PORT = 4000;

export const API_PATHS = {
  health: "/api/v1/health",
  styles: "/api/v1/styles",
  uploads: "/api/v1/uploads",
  redesigns: "/api/v1/redesigns"
} as const;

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

export type RoomStyleId = (typeof ROOM_STYLE_IDS)[number];
export type ExportFormat = (typeof EXPORT_FORMATS)[number];
export type SupportedImageMimeType = (typeof SUPPORTED_IMAGE_MIME_TYPES)[number];

export type UploadAsset = {
  tempAssetId: string;
  fileName: string;
  mimeType: SupportedImageMimeType;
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
  exportFormat: ExportFormat;
};

export type RedesignResult = {
  requestId: string;
  status: "planned" | "processing" | "completed" | "failed";
  style: RoomStyleId;
  analysis: SceneAnalysis;
  promptSummary: string;
  previewUrl: string | null;
  suggestions: string[];
  exportFormat: ExportFormat;
};

export type ApiErrorPayload = {
  code: string;
  message: string;
  retryable: boolean;
};
