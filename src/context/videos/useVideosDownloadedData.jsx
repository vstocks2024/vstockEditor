"use client";
import { useDownloadStore } from "@/store/downloadStore";

export const VideosDownloadedDataProvider = ({ children }) => children;

export default function useVideosDownloadedData() {
  const videos = useDownloadStore((s) => s.videos);
  const setVideos = useDownloadStore((s) => s.setVideos);
  const totalPages = useDownloadStore((s) => s.totalVideoPages);
  return { videos, setVideos, totalPages };
}
