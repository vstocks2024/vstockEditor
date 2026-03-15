import { create } from "zustand";

interface TemplateMenu {
  vectors: boolean;
  videos: boolean;
  illustrations: boolean;
}

interface UIState {
  openTemplateMenu: TemplateMenu;
  setOpenTemplateMenu: (menu: TemplateMenu) => void;
  closeAllMenus: () => void;
}

export const useUIStore = create<UIState>((set) => ({
  openTemplateMenu: { vectors: false, videos: false, illustrations: false },

  setOpenTemplateMenu: (menu) => set({ openTemplateMenu: menu }),

  closeAllMenus: () =>
    set({
      openTemplateMenu: { vectors: false, videos: false, illustrations: false },
    }),
}));
