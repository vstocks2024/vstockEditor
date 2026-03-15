"use client";
import { useVideoStore } from "@/store/videoStore";

export const VideoSortByContextProvider = ({ children }: { children: React.ReactNode }) => children;

export default function useVideoSortBy() {
  const openVideoSortBy = useVideoStore((s) => s.openVideoSortBy);
  const setOpenVideoSortBy = useVideoStore((s) => s.setOpenVideoSortBy);
  return { openVideoSortBy, setOpenVideoSortBy };
}
