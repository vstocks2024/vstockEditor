"use client";

import useVectorModal from "@/context/useVectorModal";
import { createClient } from "@/utils/supabase/client";
import React, { memo, useState } from "react";
import { FaArrowDownLong } from "react-icons/fa6";
import useLoggedInAdmin from "@/context/useLoggedInAdmin";
import useLoggedInUser from "@/context/useLoggedInUser";
import { useRouter } from "next/navigation";
import VectorJPEGDownloadLinkLoginAlert from "./VectorJPEGDownloadLinkLoginAlert";
import { Bounce, toast } from "react-toastify";
import useUserSubscriptionDetails from "@/context/useUserSubscriptionDetails";
import PremiumAccessDialog from '@/components/PremiumAccessDialog';

const VectorModalRightBodyOneJPEGDownloadBtn = () => {
  const { selectedVector } = useVectorModal();
  const [loading, setLoading] = useState<boolean>(false);
  const { loggedInUser } = useLoggedInUser();
  const { loggedInAdmin } = useLoggedInAdmin();
  const router = useRouter();
  const { categoryName, loading: subLoading, canDownload } = useUserSubscriptionDetails();
  const [premiumDialogOpen, setPremiumDialogOpen] = useState<boolean>(false);
  async function handleJPEGDownload() {
    if (!loggedInUser && !loggedInAdmin) router.push("/pages/login");
    else if (
      (!loggedInUser && loggedInAdmin) ||
      (loggedInUser && !loggedInAdmin)
    ) {
      if (subLoading) {
        toast.info("Checking subscription...", { position: "top-right" });
        return;
      }
      // admins bypass subscription checks
      if (!loggedInAdmin && !canDownload(selectedVector?.license)) {
        setPremiumDialogOpen(true);
        return;
      }
      try {
        setLoading(true);
        const supabase = createClient();
        const { data, error } = await supabase.storage
          .from(`${process.env.NEXT_PUBLIC_SUPABASE_BUCKET_NAME!}`)
          .download(selectedVector?.jpeg_path ?? "");
        if (error) throw new Error(error.message);
        else {
          const link = document.createElement("a");
          link.href = URL.createObjectURL(data);
          link.download = `${selectedVector?.jpeg_path?.split("/")[2]}`;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          toast.success("JPEG File Download", {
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
              .from("user_vector_download")
              .select("*", { count: "exact" })
              .eq("user_id", loggedInUser?.id)
              .eq("vector_id", selectedVector?.vector_id);
            if (error) throw new Error(error.message);
            if (count === 0) {
              // eslint-disable-next-line @typescript-eslint/no-unused-vars
              const { data, error: dataError } = await supabase
                .from("user_vector_download")
                .insert([
                  {
                    user_id: loggedInUser?.id,
                    vector_id: selectedVector?.vector_id,
                  },
                ]);
              if (dataError) throw new Error(dataError.message);
            }
          } else if (!loggedInUser && loggedInAdmin) {
            const { count, error } = await supabase
              .from("user_vector_download")
              .select("*", { count: "exact" })
              .eq("user_id", loggedInAdmin?.id)
              .eq("vector_id", selectedVector?.vector_id);
            if (error) throw new Error(error.message);
            if (count === 0) {
              // eslint-disable-next-line @typescript-eslint/no-unused-vars
              const { data, error: dataError } = await supabase
                .from("user_vector_download")
                .insert([
                  {
                    user_id: loggedInAdmin?.id,
                    vector_id: selectedVector?.vector_id,
                  },
                ]);
              if (dataError) throw new Error(dataError.message);
            }
          }
        }
      } catch (error) {
        console.error("Error downloading file", error);
        toast.error("Something went wrong with JPEG", {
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
            className={`bg-[rgb(11,172,111)]  ${loading ? "cursor-progress" : "cursor-pointer"
            } flex-nowrap font-primary text-nowrap flex flex-row items-center justify-center w-full p-1 rounded-full text-sm font-normal text-white disabled:text-white/30 mb-2`}
            onClick={handleJPEGDownload}
            disabled={loading}
          >
            JPEG&nbsp;
            <FaArrowDownLong size={13} color="#FFFFFF" />
          </button>
          <PremiumAccessDialog
            open={premiumDialogOpen}
            onOpenChange={setPremiumDialogOpen}
            onUpgrade={() => {
              setPremiumDialogOpen(false);
              router.push("/premium");
            }}
            assetType="JPEG Download"
          />
        </>
      ) : (
        <VectorJPEGDownloadLinkLoginAlert />
      )}
    </>
  );
};

export default memo(VectorModalRightBodyOneJPEGDownloadBtn);
