"use client";
import { useVideoStore } from "@/store/videoStore";

export const VideoModalContextProvider = ({ children }) => children;

export default function useVideoModal() {
  const store = useVideoStore();
  return {
    selectedVideoUrl: store.selectedVideoUrl,
    setSelectedVideoUrl: store.setSelectedVideoUrl,
    openVideoModal: store.openVideoModal,
    setOpenVideoModal: store.setOpenVideoModal,
    sizeVideoModal: store.sizeVideoModal,
    selectedVideo: store.selectedVideo,
    setSelectedVideo: store.setSelectedVideo,
    like: store.like,
    setLike: store.setLike,
    isPlaying: store.isPlaying,
    setIsPlaying: store.setIsPlaying,
  };
}
