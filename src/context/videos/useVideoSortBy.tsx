"use client";
import React, { createContext, useContext, useState } from "react";
type VideoSortByContextType = {
  openVideoSortBy: boolean;
  setOpenVideoSortBy: React.Dispatch<React.SetStateAction<boolean>>;
};

const VideoSortByContext = createContext<VideoSortByContextType | undefined>(
  undefined
);

export const VideoSortByContextProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [openVideoSortBy, setOpenVideoSortBy] = useState<boolean>(false);
  return (
    <VideoSortByContext.Provider
      value={{ openVideoSortBy, setOpenVideoSortBy }}
    >
      {children}
    </VideoSortByContext.Provider>
  );
};

export default function useVideoSortBy() {
  const context = useContext(VideoSortByContext);
  if (context === undefined) throw new Error("Context Not Defined");
  return context;
}
