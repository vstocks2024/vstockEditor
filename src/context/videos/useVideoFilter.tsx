"use client";
import { useVideoStore } from "@/store/videoStore";

export const VideoFilterContextProvider = ({ children }: { children: React.ReactNode }) => children;

export default function useVideoFilter() {
  const openVideoFilter = useVideoStore((s) => s.openVideoFilter);
  const setOpenVideoFilter = useVideoStore((s) => s.setOpenVideoFilter);
  return { openVideoFilter, setOpenVideoFilter };
}
