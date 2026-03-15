"use client";
import { useVectorStore } from "@/store/vectorStore";

export const VectorModalContextProvider = ({ children }) => children;

export default function useVectorModal() {
  const store = useVectorStore();
  return {
    selectedVectorUrl: store.selectedVectorUrl,
    setSelectedVectorUrl: store.setSelectedVectorUrl,
    openVectorModal: store.openVectorModal,
    setOpenVectorModal: store.setOpenVectorModal,
    sizeVectorModal: store.sizeVectorModal,
    selectedVector: store.selectedVector,
    setSelectedVector: store.setSelectedVector,
    like: store.like,
    setLike: store.setLike,
  };
}
