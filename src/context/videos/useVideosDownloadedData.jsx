"use client";
import { createContext, useContext, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import supabase from "@/utils/supabase/supabaseBrowserClient";

const VideosDownloadedDataContext = createContext();

export const VideosDownloadedDataProvider = ({ children }) => {
  const [videos, setVideos] = useState([]);
  const searchParams = useSearchParams();
  const sp = new URLSearchParams(searchParams);
  const [totalPages, setTotalPages] = useState(0);
  const pageLimit = 10;

  async function getVideosDownloadedData() {
    try {
      const page = Number(searchParams.get("page") ?? 1);
      const {
        data: { user },
      } = await supabase.auth.getUser();
      const type = searchParams.get("type") ?? undefined;
      if (type === "videos") {
        const { data, error } = await supabase
          .from("user_video_download")
          .select("video_id")
          .eq("user_id", user.id)
          .range((page - 1) * pageLimit, page * pageLimit - 1);
        if (error) throw new Error(error.message);
        else {
          const videoIds = data.map((item) => item.video_id);
          const { data: videosData, error } = await supabase
            .from("video_details")
            .select("*")
            .in("video_id", videoIds);
          if (error) throw new Error(error.message);
          else {
            setVideos(videosData);
          }
        }
      } else if (type === "videos") {
        setVideos([]);
      }
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  async function getTotalPages() {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      const type = searchParams.get("type") ?? undefined;
      if (type === "videos") {
        const { count, error } = await supabase
          .from("user_video_download")
          .select("*", { count: "exact" })
          .eq("user_id", user.id);
        if (error) throw new Error(error.message);
        else {
          setTotalPages(Math.ceil(Number(count) / pageLimit));
        }
      } else if (type === "videos") {
        setTotalPages(0);
      }
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    getTotalPages();
    getVideosDownloadedData();
  }, [searchParams]);
  return (
    <VideosDownloadedDataContext.Provider
      value={{ videos, setVideos, totalPages }}
    >
      {children}
    </VideosDownloadedDataContext.Provider>
  );
};

export default function useVideosDownloadedData() {
  return useContext(VideosDownloadedDataContext);
}
