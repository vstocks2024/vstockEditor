import { create } from "zustand";

interface VideoFile {
  video_id: string;
  name?: string;
  description?: string;
  license?: string;
  path?: string;
  [key: string]: unknown;
}

interface VideoState {
  videos: VideoFile[];
  totalPages: number;
  loading: boolean;
  error: string | null;

  openVideoModal: boolean;
  selectedVideo: VideoFile | null;
  selectedVideoUrl: string | null;
  sizeVideoModal: string;
  like: boolean;
  isPlaying: boolean;

  openVideoFilter: boolean;
  openVideoSortBy: boolean;

  setVideos: (v: VideoFile[]) => void;
  setTotalPages: (n: number) => void;
  setLoading: (b: boolean) => void;
  setError: (e: string | null) => void;

  openModal: (video: VideoFile, url: string) => void;
  closeModal: () => void;
  setLike: (b: boolean) => void;
  setIsPlaying: (b: boolean) => void;
  setSelectedVideo: (v: VideoFile | null) => void;
  setSelectedVideoUrl: (url: string | null) => void;
  setSizeVideoModal: (s: string) => void;
  setOpenVideoModal: (b: boolean) => void;

  setOpenVideoFilter: (b: boolean) => void;
  toggleVideoFilter: () => void;
  setOpenVideoSortBy: (b: boolean) => void;
}

export const useVideoStore = create<VideoState>((set, get) => ({
  videos: [],
  totalPages: 0,
  loading: true,
  error: null,

  openVideoModal: false,
  selectedVideo: null,
  selectedVideoUrl: null,
  sizeVideoModal: "6xl",
  like: false,
  isPlaying: false,

  openVideoFilter: false,
  openVideoSortBy: false,

  setVideos: (v) => set({ videos: v }),
  setTotalPages: (n) => set({ totalPages: n }),
  setLoading: (b) => set({ loading: b }),
  setError: (e) => set({ error: e }),

  openModal: (video, url) =>
    set({
      selectedVideo: video,
      selectedVideoUrl: url,
      openVideoModal: true,
      like: false,
      isPlaying: false,
    }),

  closeModal: () =>
    set({
      openVideoModal: false,
      selectedVideo: null,
      selectedVideoUrl: null,
      like: false,
      isPlaying: false,
    }),

  setLike: (b) => set({ like: b }),
  setIsPlaying: (b) => set({ isPlaying: b }),
  setSelectedVideo: (v) => set({ selectedVideo: v }),
  setSelectedVideoUrl: (url) => set({ selectedVideoUrl: url }),
  setSizeVideoModal: (s) => set({ sizeVideoModal: s }),
  setOpenVideoModal: (b) => {
    if (!b) {
      set({
        openVideoModal: false,
        selectedVideo: null,
        selectedVideoUrl: null,
        like: false,
        isPlaying: false,
      });
    } else {
      set({ openVideoModal: true });
    }
  },

  setOpenVideoFilter: (b) => set({ openVideoFilter: b }),
  toggleVideoFilter: () => set({ openVideoFilter: !get().openVideoFilter }),
  setOpenVideoSortBy: (b) => set({ openVideoSortBy: b }),
}));
