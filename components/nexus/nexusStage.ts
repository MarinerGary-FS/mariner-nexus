import type { NexusNodeId, NexusObjectiveId } from "@/content/nexus";

/* Generated from the ML-03 render (lookdev nexus_film.py): where each node's part sits on the stage, in percent. */
export type NexusCut = "d" | "m";
export type NexusStageAnchors = Partial<Record<NexusNodeId, [number, number]>>;

export const NEXUS_FILM_ROOT = "/nexus-film";
export const NEXUS_FILM_FRAMES = 13;

export const nexusStage: Record<NexusCut, Partial<Record<NexusObjectiveId, NexusStageAnchors>>> = {
  d: {"build": {"objective": [13.02, 65.16], "audience": [24.2, 48.6], "strategy": [37.1, 55.8], "content": [43.98, 36.36], "experience": [53.44, 47.16], "platform": [63.76, 28.44], "systems": [70.64, 39.24], "outcome": [82.68, 19.8]}, "transform": {"objective": [13.02, 27.0], "audience": [17.32, 63.72], "strategy": [41.4, 39.96], "content": [30.22, 17.64], "experience": [56.02, 47.16], "platform": [31.94, 70.92], "systems": [70.64, 39.96], "outcome": [82.68, 45.0]}, "connect": {"objective": [12.16, 23.4], "strategy": [24.2, 28.44], "experience": [37.1, 38.52], "data": [49.14, 30.6], "systems": [56.02, 50.76], "intelligence": [68.92, 37.08], "operation": [77.52, 50.76], "outcome": [85.26, 65.16]}, "explore": {"objective": [50.0, 75.24], "audience": [12.16, 26.28], "strategy": [32.8, 55.8], "content": [27.64, 16.92], "experience": [46.56, 43.56], "platform": [66.34, 16.2], "data": [86.12, 26.28], "systems": [60.32, 57.24], "intelligence": [77.52, 44.28], "outcome": [50.0, 13.32]}},
  m: {"build": {"objective": [71.28, 11.6], "audience": [53.8, 22.0], "strategy": [61.4, 34.0], "content": [40.88, 40.4], "experience": [52.28, 49.2], "platform": [32.52, 58.8], "systems": [43.92, 65.2], "outcome": [23.4, 76.4]}, "transform": {"objective": [31.0, 11.6], "audience": [69.76, 15.6], "strategy": [44.68, 38.0], "content": [21.12, 27.6], "experience": [52.28, 51.6], "platform": [77.36, 29.2], "systems": [44.68, 65.2], "outcome": [50.0, 76.4]}, "connect": {"objective": [27.2, 10.8], "strategy": [32.52, 22.0], "experience": [43.16, 34.0], "data": [34.8, 45.2], "systems": [56.08, 51.6], "intelligence": [41.64, 63.6], "operation": [56.08, 71.6], "outcome": [71.28, 78.8]}, "explore": {"objective": [81.92, 46.0], "audience": [30.24, 10.8], "strategy": [61.4, 30.0], "content": [20.36, 25.2], "experience": [48.48, 42.8], "platform": [19.6, 61.2], "data": [30.24, 79.6], "systems": [62.92, 55.6], "intelligence": [49.24, 71.6], "outcome": [16.56, 46.0]}},
};
