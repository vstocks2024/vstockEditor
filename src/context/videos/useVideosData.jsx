"use client";
import { useVideoStore } from "@/store/videoStore";

export const VideosDataContextProvider = ({ children }) => children;

export default function useVideosData() {
  const videos = useVideoStore((s) => s.videos);
  const totalPages = useVideoStore((s) => s.totalPages);
  const loading = useVideoStore((s) => s.loading);
  const setVideos = useVideoStore((s) => s.setVideos);
  return { videos, setVideos, totalPages, loading };
}
