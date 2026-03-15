"use client";
import { useUIStore } from "@/store/uiStore";
import React from "react";

export const TemplateMenuContextProvider = ({ children }: { children: React.ReactNode }) => children;

export default function useTemplateMenu() {
  const openTemplateMenu = useUIStore((s) => s.openTemplateMenu);
  const setOpenTemplateMenuRaw = useUIStore((s) => s.setOpenTemplateMenu);
  const setOpenTemplateMenu = (menu: { vectors: boolean; videos: boolean; illustartions: boolean }) => {
    setOpenTemplateMenuRaw({ vectors: menu.vectors, videos: menu.videos, illustrations: menu.illustartions ?? false });
  };
  return { openTemplateMenu: { ...openTemplateMenu, illustartions: openTemplateMenu.illustrations }, setOpenTemplateMenu };
}
