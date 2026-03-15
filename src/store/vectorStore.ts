import { create } from "zustand";

interface VectorFile {
  vector_id: string;
  name?: string;
  description?: string;
  license?: string;
  jpeg_path?: string;
  ai_path?: string;
  svg_path?: string;
  likes?: number;
  [key: string]: unknown;
}

interface VectorState {
  vectors: VectorFile[];
  totalPages: number;
  loading: boolean;
  error: string | null;

  openVectorModal: boolean;
  selectedVector: VectorFile | null;
  selectedVectorUrl: string | null;
  sizeVectorModal: string;
  like: boolean;

  openVectorFilter: boolean;
  openVectorSortBy: boolean;

  setVectors: (vectors: VectorFile[]) => void;
  setTotalPages: (n: number) => void;
  setLoading: (b: boolean) => void;
  setError: (e: string | null) => void;

  openModal: (vector: VectorFile, url: string) => void;
  closeModal: () => void;
  setLike: (b: boolean) => void;
  setSelectedVector: (v: VectorFile | null) => void;
  setSelectedVectorUrl: (url: string | null) => void;
  setSizeVectorModal: (s: string) => void;
  setOpenVectorModal: (b: boolean) => void;

  setOpenVectorFilter: (b: boolean) => void;
  toggleVectorFilter: () => void;
  setOpenVectorSortBy: (b: boolean) => void;
}

export const useVectorStore = create<VectorState>((set, get) => ({
  vectors: [],
  totalPages: 0,
  loading: true,
  error: null,

  openVectorModal: false,
  selectedVector: null,
  selectedVectorUrl: null,
  sizeVectorModal: "6xl",
  like: false,

  openVectorFilter: false,
  openVectorSortBy: false,

  setVectors: (vectors) => set({ vectors }),
  setTotalPages: (n) => set({ totalPages: n }),
  setLoading: (b) => set({ loading: b }),
  setError: (e) => set({ error: e }),

  openModal: (vector, url) =>
    set({
      selectedVector: vector,
      selectedVectorUrl: url,
      openVectorModal: true,
      like: false,
    }),

  closeModal: () =>
    set({
      openVectorModal: false,
      selectedVector: null,
      selectedVectorUrl: null,
      like: false,
    }),

  setLike: (b) => set({ like: b }),
  setSelectedVector: (v) => set({ selectedVector: v }),
  setSelectedVectorUrl: (url) => set({ selectedVectorUrl: url }),
  setSizeVectorModal: (s) => set({ sizeVectorModal: s }),
  setOpenVectorModal: (b) => {
    if (!b) {
      set({
        openVectorModal: false,
        selectedVector: null,
        selectedVectorUrl: null,
        like: false,
      });
    } else {
      set({ openVectorModal: true });
    }
  },

  setOpenVectorFilter: (b) => set({ openVectorFilter: b }),
  toggleVectorFilter: () => set({ openVectorFilter: !get().openVectorFilter }),
  setOpenVectorSortBy: (b) => set({ openVectorSortBy: b }),
}));
