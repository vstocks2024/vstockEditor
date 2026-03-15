import { create } from "zustand";

interface DownloadState {
  vectors: unknown[];
  videos: unknown[];
  totalVectorPages: number;
  totalVideoPages: number;
  loading: boolean;
  error: string | null;

  setVectors: (v: unknown[]) => void;
  setVideos: (v: unknown[]) => void;
  setTotalVectorPages: (n: number) => void;
  setTotalVideoPages: (n: number) => void;
  setLoading: (b: boolean) => void;
  setError: (e: string | null) => void;
}

export const useDownloadStore = create<DownloadState>((set) => ({
  vectors: [],
  videos: [],
  totalVectorPages: 0,
  totalVideoPages: 0,
  loading: false,
  error: null,

  setVectors: (v) => set({ vectors: v }),
  setVideos: (v) => set({ videos: v }),
  setTotalVectorPages: (n) => set({ totalVectorPages: n }),
  setTotalVideoPages: (n) => set({ totalVideoPages: n }),
  setLoading: (b) => set({ loading: b }),
  setError: (e) => set({ error: e }),
}));
