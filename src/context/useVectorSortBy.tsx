"use client";
import { useVectorStore } from "@/store/vectorStore";

export const VectorSortByContextProvider = ({ children }: { children: React.ReactNode }) => children;

export default function useVectorSortBy() {
  const openVectorSortBy = useVectorStore((s) => s.openVectorSortBy);
  const setOpenVectorSortBy = useVectorStore((s) => s.setOpenVectorSortBy);
  return { openVectorSortBy, setOpenVectorSortBy };
}
