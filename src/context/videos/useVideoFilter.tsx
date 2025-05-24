"use client";
import React, { createContext, useContext, useState } from "react";
type VideoFilterContextType = {
  openVideoFilter: boolean;
  setOpenVideoFilter: React.Dispatch<React.SetStateAction<boolean>>;
};

const VideoFilterContext = createContext<VideoFilterContextType | undefined>(
  undefined
);

export const VideoFilterContextProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [openVideoFilter, setOpenVideoFilter] = useState<boolean>(false);
  return (
    <VideoFilterContext.Provider
      value={{ openVideoFilter, setOpenVideoFilter }}
    >
      {children}
    </VideoFilterContext.Provider>
  );
};

export default function useVideoFilter() {
  const context = useContext(VideoFilterContext);
  if (context === undefined) throw new Error("Context Not Defined");
  return context;
}
