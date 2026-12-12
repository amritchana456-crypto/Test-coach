export const MOTION = {
  fast: 0.15,
  base: 0.25,
  slow: 0.38,
  ease: [0.22, 1, 0.36, 1] as const,
  spring: {
    type: "spring" as const,
    stiffness: 380,
    damping: 32,
    mass: 0.85,
  },
  tapScale: 0.97,
};
