"use client";
import React, { createContext, useContext, useState } from "react";

type TemplateMenuType={
  vectors:boolean;
  videos:boolean;
  illustartions:boolean;
}

type TemplateMenuContextType = {
  openTemplateMenu: TemplateMenuType;
  setOpenTemplateMenu: React.Dispatch<React.SetStateAction<TemplateMenuType>>;
};

const TemplateMenuContext = createContext<TemplateMenuContextType | undefined>(
  undefined
);


export const TemplateMenuContextProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [openTemplateMenu, setOpenTemplateMenu] = useState<TemplateMenuType>({
    vectors: false,
    videos: false,
    illustartions: false,
  });
  return (
    <TemplateMenuContext.Provider
      value={{ openTemplateMenu, setOpenTemplateMenu }}
    >
      {children}
    </TemplateMenuContext.Provider>
  );
};

export default function useTemplateMenu() {
  const context = useContext(TemplateMenuContext);
  if (context === undefined) throw new Error("Context Not Defined");
  return context;
}

