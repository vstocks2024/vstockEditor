"use client";
import { useDownloadStore } from "@/store/downloadStore";

export const VectorsDownloadedDataProvider = ({ children }) => children;

export default function useVectorsDownloadedData() {
  const vectors = useDownloadStore((s) => s.vectors);
  const setVectors = useDownloadStore((s) => s.setVectors);
  const totalPages = useDownloadStore((s) => s.totalVectorPages);
  return { vectors, setVectors, totalPages };
}
