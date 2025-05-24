"use client";
import React, { createContext, useContext, useState } from "react";

type VideosTemplateMenuContextType = {
  openVideosTemplateMenu: boolean;
  setOpenVideosTemplateMenu: React.Dispatch<React.SetStateAction<boolean>>;
};

const VideosTemplateMenuContext = createContext<VideosTemplateMenuContextType | undefined>(undefined);

export const TemplateMenuContextProvider = ({children}: {
  children: React.ReactNode;
}) => {
  const [openVideosTemplateMenu, setOpenVideosTemplateMenu] =useState<boolean>(false);

  return (
    <VideosTemplateMenuContext.Provider
      value={{ openVideosTemplateMenu, setOpenVideosTemplateMenu }}
    >
      {children}
    </VideosTemplateMenuContext.Provider>
  );
};

export default function useVideosTemplateMenu() {
  const context = useContext(VideosTemplateMenuContext);
  if (context === undefined) throw new Error("Context Not Defined");
  return context;
}
