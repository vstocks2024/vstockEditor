"use client";
import { useVectorStore } from "@/store/vectorStore";

export const VectorFilterContextProvider = ({ children }: { children: React.ReactNode }) => children;

export default function useVectorFilter() {
  const openVectorFilter = useVectorStore((s) => s.openVectorFilter);
  const setOpenVectorFilter = useVectorStore((s) => s.setOpenVectorFilter);
  return { openVectorFilter, setOpenVectorFilter };
}
