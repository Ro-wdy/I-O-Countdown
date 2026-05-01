/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type ThemeKey = 10 | 9 | 8 | 7 | 6 | 5 | 4 | 3 | 2 | 1 | 0;

export interface CountdownTheme {
  number: number;
  label: string;
  concept: string;
  color: string;
}

export const COUNTDOWN_THEMES: Record<number, CountdownTheme> = {
  10: {
    number: 10,
    label: "Origin",
    concept: "The birth of intent-driven code",
    color: "#FFFFFF",
  },
  9: {
    number: 9,
    label: "Flow",
    concept: "Seamless AI-assisted context streams",
    color: "#4285F4",
  },
  8: {
    number: 8,
    label: "Infinity",
    concept: "The self-optimizing software lifecycle",
    color: "#34A853",
  },
  7: {
    number: 7,
    label: "Neural",
    concept: "Interconnected agent networks",
    color: "#EA4335",
  },
  6: {
    number: 6,
    label: "Voice",
    concept: "Natural language as the primary interface",
    color: "#FBBC05",
  },
  5: {
    number: 5,
    label: "Entropy",
    concept: "Generative chaos and creative exploration",
    color: "#A142F4",
  },
  4: {
    number: 4,
    label: "Structure",
    concept: "Autonomous architectural patterns",
    color: "#00E5FF",
  },
  3: {
    number: 3,
    label: "Velocity",
    concept: "Hyper-speed development cycles",
    color: "#FF5722",
  },
  2: {
    number: 2,
    label: "Synthesis",
    concept: "Human-AI collaborative integration",
    color: "#E91E63",
  },
  1: {
    number: 1,
    label: "Singularity",
    concept: "The fully autonomous agent era",
    color: "#00C853",
  },
};
