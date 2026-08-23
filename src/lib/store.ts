import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Currency, DryRunResult, Job } from "./types";

interface DeskState {
  hasHydrated: boolean;
  jobs: Job[];
  currency: Currency;
  setHasHydrated: (v: boolean) => void;
  setCurrency: (c: Currency) => void;
  upsertJob: (job: Job) => void;
  patchJob: (id: string, patch: Partial<Job>) => void;
  removeJob: (id: string) => void;
  saveDryRun: (jobId: string, result: DryRunResult) => void;
  getJob: (id: string) => Job | undefined;
}

export const useDesk = create<DeskState>()(
  persist(
    (set, get) => ({
      hasHydrated: false,
      jobs: [],
      currency: "GBP",
      setHasHydrated: (v) => set({ hasHydrated: v }),
      setCurrency: (c) => set({ currency: c }),
      upsertJob: (job) =>
        set((s) => {
          const i = s.jobs.findIndex((j) => j.id === job.id);
          const jobs = [...s.jobs];
          if (i >= 0) jobs[i] = job;
          else jobs.unshift(job);
          return { jobs };
        }),
      patchJob: (id, patch) =>
        set((s) => ({
          jobs: s.jobs.map((j) =>
            j.id === id
              ? { ...j, ...patch, updatedAt: new Date().toISOString() }
              : j,
          ),
        })),
      removeJob: (id) =>
        set((s) => ({ jobs: s.jobs.filter((j) => j.id !== id) })),
      saveDryRun: (jobId, result) =>
        set((s) => ({
          jobs: s.jobs.map((j) =>
            j.id === jobId
              ? {
                  ...j,
                  dryRuns: { ...j.dryRuns, [result.agentId]: result },
                  updatedAt: new Date().toISOString(),
                }
              : j,
          ),
        })),
      getJob: (id) => get().jobs.find((j) => j.id === id),
    }),
    {
      name: "walk-in-desk",
      skipHydration: true,
      partialize: (s) => ({ jobs: s.jobs, currency: s.currency }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    },
  ),
);
