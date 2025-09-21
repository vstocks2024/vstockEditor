import React, { memo } from "react";
import { TableCell } from "./table";
import { GrLicense } from "react-icons/gr";
import { GrDownload } from "react-icons/gr";
import { Bounce, toast } from "react-toastify";
import { useRouter } from "next/navigation";
import useLoggedInUser from "@/context/useLoggedInUser";
import useLoggedInAdmin from "@/context/useLoggedInAdmin";
import { createClient } from "@/utils/supabase/client";

const AttributeVideosTableCell = ({ videoPath }: { videoPath: string }) => {
  const { loggedInUser } = useLoggedInUser();
  const { loggedInAdmin } = useLoggedInAdmin();
  const router = useRouter();
  async function handleDownloadClick() {
    if (!loggedInUser && !loggedInAdmin) router.push("/pages/login");
    else if (
      (!loggedInUser && loggedInAdmin) ||
      (loggedInUser && !loggedInAdmin)
    ) {
      try {
        const supabase = createClient();
        const { data, error } = await supabase.storage
          .from(`${process.env.NEXT_PUBLIC_SUPABASE_BUCKET_NAME!}`)
          .download(`${videoPath}`);
        if (error) throw new Error(error.message);
        else {
          const link = document.createElement("a");
          link.href = URL.createObjectURL(data);
          link.download = `${videoPath.split("/")[2]}`;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          toast.success("MP4 File Download", {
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
        }
      } catch (error) {
        console.error("Error downloading file", error);
        toast.error("Something went wrong with MP4", {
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
      }
    }
  }

  return (
    <TableCell className="">
      <div className="flex flex-row items-center w-full justify-end-safe space-x-2 pr-3">
        <button className="py-2 px-2.5 border border-gray-300 rounded-md cursor-pointer">
          <GrLicense size={24} />
        </button>
        <button
          onClick={handleDownloadClick}
          className="p-2 border border-gray-300 cursor-pointer rounded-md"
        >
          <GrDownload size={24} />
        </button>
      </div>
    </TableCell>
  );
};

export default memo(AttributeVideosTableCell);
