import { RedesignRequest, RoomStyleId, SceneAnalysis } from "@bete/shared";

export function buildPromptSummary(
  request: RedesignRequest,
  analysis: SceneAnalysis
) {
  const styleIntent = describeStyle(request.style);
  const userPrompt = request.customPrompt?.trim()
    ? ` Extra preference: ${request.customPrompt.trim()}.`
    : "";

  return [
    `Redesign the room in a ${styleIntent} direction.`,
    `Keep the visible layout grounded in the uploaded scene.`,
    `Work around these furniture anchors: ${analysis.furniture.join(", ")}.`,
    `Preserve the shell surfaces while upgrading styling, lighting, palette, and decor.`,
    userPrompt
  ]
    .join(" ")
    .trim();
}

export function buildSuggestions(style: RoomStyleId, furniture: string[]) {
  const base = [
    "Consider layered lighting to strengthen mood and depth.",
    "Use one focal decor zone instead of filling every wall.",
    "Keep circulation space open around the largest furniture pieces."
  ];

  if (style === "gaming") {
    return [
      "Add a monitor shelf or cable-managed desk wall.",
      "Introduce accent LED lighting behind the desk or headboard.",
      ...base
    ];
  }

  if (style === "cozy") {
    return [
      "Add a soft rug to anchor the seating or bed zone.",
      "Use warm lamps instead of relying only on ceiling light.",
      ...base
    ];
  }

  if (furniture.includes("desk")) {
    return [
      "Add vertical storage above the desk to reduce surface clutter.",
      ...base
    ];
  }

  return base;
}

function describeStyle(style: RoomStyleId) {
  switch (style) {
    case "minimal":
      return "minimal";
    case "modern":
      return "modern";
    case "gaming":
      return "gaming setup";
    case "cozy":
      return "cozy";
    case "scandinavian":
      return "warm Scandinavian";
  }
}
