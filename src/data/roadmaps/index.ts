import { ROADMAP_TRACKS } from "./tracks";
import type {
  RoadmapPhase,
  RoadmapQuizQuestion,
  RoadmapResource,
  RoadmapResourceSection,
  RoadmapTrack,
  RoadmapTrackId,
} from "./types";

export { ROADMAP_TRACKS };
export type {
  RoadmapPhase,
  RoadmapQuizQuestion,
  RoadmapResource,
  RoadmapResourceSection,
  RoadmapTrack,
  RoadmapTrackId,
};

export const VALID_ROADMAP_TRACK_IDS: readonly RoadmapTrackId[] = [
  "beginner",
  "web-dev",
  "it-network",
  "ai-llm",
];

export function getRoadmapTrackById(id: string): RoadmapTrack {
  return ROADMAP_TRACKS.find((t) => t.id === id) ?? ROADMAP_TRACKS[0];
}

export function countTrackResources(track: RoadmapTrack): number {
  return track.phases.reduce((sum, phase) => sum + phase.resources.length, 0);
}
