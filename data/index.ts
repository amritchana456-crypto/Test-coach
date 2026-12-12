import { mockRepository } from "./mock/repositories";
import type { CoachingRepository } from "./types";

// "The Door": later in Phase 6, swap this single export to the Supabase repository.
export const coachingRepo: CoachingRepository = mockRepository;

export * from "./types";
export * from "./mock/seed";
