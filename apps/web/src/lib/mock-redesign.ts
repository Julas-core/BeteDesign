import { ROOM_STYLES, RoomStyleId } from "@bete/shared";

type BuildMockRedesignInput = {
  style: RoomStyleId;
  fileCount: number;
  customPrompt: string;
};

export type MockRedesignResult = {
  headline: string;
  narrative: string;
  suggestions: string[];
  analysisNotes: string[];
};

export function buildMockRedesignResult(
  input: BuildMockRedesignInput
): MockRedesignResult {
  const selectedStyle = ROOM_STYLES.find((style) => style.id === input.style);
  const headline = `${selectedStyle?.label ?? "Styled"} concept ready`;
  const promptTail = input.customPrompt.trim()
    ? `Custom direction included: ${input.customPrompt.trim()}.`
    : "No custom prompt yet, so the style preset drives the concept.";

  return {
    headline,
    narrative: [
      `This starter plans a ${selectedStyle?.label.toLowerCase() ?? "refined"} redesign that keeps the original room shell intact.`,
      `It assumes ${input.fileCount} uploaded reference image${input.fileCount === 1 ? "" : "s"} for lightweight scene grounding.`,
      promptTail
    ].join(" "),
    suggestions: buildSuggestions(input.style),
    analysisNotes: [
      "Walls, floor, and ceiling are treated as fixed anchors.",
      "Large furniture keeps its position while finishes and decor shift.",
      "The real AI generation step will plug into the API contract next."
    ]
  };
}

function buildSuggestions(style: RoomStyleId) {
  switch (style) {
    case "gaming":
      return [
        "Add desk accent lighting and cable-managed shelving.",
        "Use one strong focal wall instead of lighting every surface.",
        "Keep darker tones low in the room to preserve openness."
      ];
    case "cozy":
      return [
        "Layer warm light sources at different heights.",
        "Introduce a rug and soft textiles to anchor the room.",
        "Use one or two wood tones to keep the space calm."
      ];
    case "minimal":
      return [
        "Reduce visible clutter and hide storage where possible.",
        "Limit the palette to neutrals plus one quiet accent.",
        "Use larger decor pieces instead of many small objects."
      ];
    case "modern":
      return [
        "Use crisp furniture silhouettes with clean negative space.",
        "Introduce contrast through materials rather than heavy color.",
        "Keep lighting sculptural and intentional."
      ];
    case "scandinavian":
      return [
        "Favor light timber and soft off-white surfaces.",
        "Use woven texture to prevent the room from feeling flat.",
        "Let daylight and warm secondary lamps share the scene."
      ];
  }
}

