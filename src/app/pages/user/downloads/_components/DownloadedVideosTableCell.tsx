"use client";
import React, { memo, useEffect, useState } from "react";
import { TableCell } from "./table";
import supabase from "@/utils/supabase/supabaseBrowserClient";
import useLoggedInAdmin from "@/context/useLoggedInAdmin";
import useLoggedInUser from "@/context/useLoggedInUser";

const DownloadedVideosTableCell = ({ videoId }: { videoId: string }) => {
  const { loggedInUser } = useLoggedInUser();
  const { loggedInAdmin } = useLoggedInAdmin();
  const [downloadedAt, setDownloadedAt] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      if (!loggedInUser && !loggedInAdmin) return;
      else if (!loggedInUser && loggedInAdmin) {
        const { data, error } = await supabase
          .from("user_video_download")
          .select("downloaded_at")
          .eq("user_id", loggedInAdmin?.user_id)
          .eq("video_id", videoId);
        if (error) throw new Error(error.message);
        else {
          const date = new Date(data[0]?.downloaded_at);
          // Format for readability (e.g., "April 25, 2025, 7:02 PM")
          const formattedDate = new Intl.DateTimeFormat("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
            // hour: "2-digit",
            // minute: "2-digit",
          }).format(date);
          setDownloadedAt(formattedDate);
        }
      } else if (loggedInUser && !loggedInAdmin) {
        const { data, error } = await supabase
          .from("user_video_download")
          .select("downloaded_at")
          .eq("user_id", loggedInUser?.id)
          .eq("video_id", videoId);
        if (error) throw new Error(error.message);
        else {
          const date = new Date(data[0]?.downloaded_at);
          // Format for readability (e.g., "April 25, 2025, 7:02 PM")
          const formattedDate = new Intl.DateTimeFormat("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
            // hour: "2-digit",
            // minute: "2-digit",
          }).format(date);
          setDownloadedAt(formattedDate);
        }
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <TableCell className="w-0 lg:w-auto">
      <div className="hidden lg:flex">{downloadedAt}</div>
    </TableCell>
  );
};

export default memo(DownloadedVideosTableCell);
