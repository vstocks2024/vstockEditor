"use client";
import useLoggedInAdmin from "@/context/useLoggedInAdmin";
import useLoggedInUser from "@/context/useLoggedInUser";
import useVideoModal from "@/context/videos/useVideoModal";
import { createClient } from "@/utils/supabase/client";
import { useRouter } from "next/navigation";
import React, { memo, useState } from "react";
import { FaArrowDownLong } from "react-icons/fa6";
import VideoMp4DownloadLinkLoginAlert from "./VideoMp4DownloadLinkLoginAlert";
import { Bounce, toast } from "react-toastify";
import useUserSubscriptionDetails from "@/context/useUserSubscriptionDetails";
import PremiumAccessDialog from '@/components/PremiumAccessDialog';

const VideoWebmDownloadLink = () => {
  const router = useRouter();
  const { selectedVideo } = useVideoModal();
  const [loading, setLoading] = useState<boolean>(false);
  const { loggedInUser } = useLoggedInUser();
  const { loggedInAdmin } = useLoggedInAdmin();
  const { categoryName, loading: subLoading, canDownload } = useUserSubscriptionDetails();
  const [premiumDialogOpen, setPremiumDialogOpen] = useState<boolean>(false);
  async function handleWebmDownload() {
    if (!loggedInUser && !loggedInAdmin) router.push("/pages/login");
    else if (
      (!loggedInUser && loggedInAdmin) ||
      (loggedInUser && !loggedInAdmin)
    ) {
      if (subLoading) {
        toast.info("Checking subscription...", { position: "top-right" });
        return;
      }
      if (!loggedInAdmin && !canDownload(selectedVideo?.license)) {
        setPremiumDialogOpen(true);
        return;
      }
      try {
        setLoading(true);
        const supabase = createClient();
        const { data, error } = await supabase.storage
          .from(`${process.env.NEXT_PUBLIC_SUPABASE_BUCKET_NAME!}`)
          .download(selectedVideo?.path);
        if (error) throw new Error(error.message);
        const link = document.createElement("a");
        link.href = URL.createObjectURL(data);
        link.download = `${selectedVideo?.svg_path.split("/")[2]}`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        toast.success("SVG File Download", {
          position: "top-right",
          autoClose: 4000,
          hideProgressBar: true,
          closeOnClick: false,
          pauseOnHover: false,
          draggable: true,
          progress: undefined,
          theme: "light",
          transition: Bounce,
        });
        if (loggedInUser && !loggedInAdmin) {
          const { count, error } = await supabase
            .from("user_video_download")
            .select("*", { count: "exact" })
            .eq("user_id", loggedInUser?.id)
            .eq("video_id", selectedVideo?.video_id);
          if (error) throw new Error(error.message);
          if (count === 0) {
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
            const { data, error: dataError } = await supabase
              .from("user_video_download")
              .insert([
                {
                  user_id: loggedInUser?.id,
                  video_id: selectedVideo?.video_id,
                },
              ]);
            if (dataError) throw new Error(dataError.message);
          }
        } else if (!loggedInUser && loggedInAdmin) {
          const { count, error } = await supabase
            .from("user_video_download")
            .select("*", { count: "exact" })
            .eq("user_id", loggedInAdmin?.id)
            .eq("video_id", selectedVideo?.video_id);
          if (error) throw new Error(error.message);
          if (count === 0) {
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
            const { data, error: dataError } = await supabase
              .from("user_video_download")
              .insert([
                {
                  user_id: loggedInAdmin?.id,
                  video_id: selectedVideo?.video_id,
                },
              ]);
            if (dataError) throw new Error(dataError.message);
          }
        }
      } catch (error) {
        console.error("Error downloading file:", error);
        toast.error("Something went wrong", {
          position: "top-right",
          autoClose: 4000,
          hideProgressBar: false,
          closeOnClick: false,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "light",
          transition: Bounce,
        });
        throw error;
      } finally {
        setLoading(false);
      }
    }
  }

  return (
    <>
      {(loggedInUser && !loggedInAdmin) || (!loggedInUser && loggedInAdmin) ? (
        <>
          <button
            className={`bg-[#0BAC6F]  ${loading ? "cursor-progress" : "cursor-pointer"
              } flex-nowrap font-primary text-nowrap flex flex-row items-center justify-center w-[30%] p-1 rounded-full text-lg font-normal text-white disabled:text-white/30`}
            onClick={handleWebmDownload}
            disabled={loading}
          >
            WEBM&nbsp;
            <FaArrowDownLong size={13} color="#FFFFFF" />
          </button>
          <PremiumAccessDialog
            open={premiumDialogOpen}
            onOpenChange={setPremiumDialogOpen}
            onUpgrade={() => {
              setPremiumDialogOpen(false);
              router.push("/premium");
            }}
            assetType="Video Download"
          />
        </>
      ) : (
        <VideoMp4DownloadLinkLoginAlert />
      )}
    </>
  );
};

export default memo(VideoWebmDownloadLink);



