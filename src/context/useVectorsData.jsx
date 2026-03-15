"use client";
import { useVectorStore } from "@/store/vectorStore";

export const VectorsDataContextProvider = ({ children }) => children;

export default function useVectorsData() {
  const vectors = useVectorStore((s) => s.vectors);
  const totalPages = useVectorStore((s) => s.totalPages);
  const loading = useVectorStore((s) => s.loading);
  const setVectors = useVectorStore((s) => s.setVectors);
  return { vectors, setVectors, totalPages, loading };
}
