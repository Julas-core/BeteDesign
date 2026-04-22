import { SceneAnalysis, UploadAsset } from "@bete/shared";

export function analyzeRoomScene(sourceAssets: UploadAsset[]): SceneAnalysis {
  const fileNames = sourceAssets.map((asset) => asset.fileName.toLowerCase()).join(" ");
  const furniture = inferFurniture(fileNames);

  return {
    surfaces: ["walls", "floor", "ceiling"],
    furniture,
    layoutNotes: [
      sourceAssets.length > 1
        ? "Multiple reference angles received; use them to reinforce layout consistency."
        : "Single reference image received; keep the redesign anchored to the visible room geometry.",
      "Preserve the position of large furniture and avoid changing the room shell.",
      "Favor texture, lighting, decor, and surface updates over structural edits."
    ],
    confidence: sourceAssets.length > 1 ? "medium" : "low"
  };
}

function inferFurniture(fileNames: string) {
  const matches = [
    ["bed", "bed"],
    ["desk", "desk"],
    ["sofa", "sofa"],
    ["couch", "sofa"],
    ["chair", "chair"],
    ["table", "table"]
  ].flatMap(([needle, label]) => (fileNames.includes(needle) ? [label] : []));

  return matches.length > 0 ? Array.from(new Set(matches)) : ["bed or seating", "storage piece"];
}

