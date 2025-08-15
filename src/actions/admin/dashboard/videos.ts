"use server";
import { createClient } from "@/utils/supabase/server";
import { revalidateTag } from "next/cache";
import { permanentRedirect } from "next/navigation";

type prevStateType = {
  videoname: string | undefined;
  videodescription: string | undefined;
  videocategory: string[] | undefined;
  videotags: string[] | undefined;
  videolicense: string | undefined;
  videoorientation: string | undefined;
  videofile: File | undefined;
};

export async function handleNewVideoSubmitForm(
  prevState: prevStateType,
  formData: FormData
): Promise<prevStateType> {
  const videoname = (formData.get("videoname") as string) || undefined;
  const videodescription =(formData.get("videodescription") as string) || undefined;
  const videocategory =(formData.getAll("videocategory") as string[]) || undefined;
const videotags = (formData.getAll("videotags") as string[]) || undefined;
  const videolicense = (formData.get("videolicense") as string) || undefined;
  const videoorientation = (formData.get("videoorientation") as string) || undefined;
  const videofile = (formData.get("videofile") as File) || undefined;
  try {
    const supabase = await createClient();
    if (
      videoname &&
      videodescription &&
      videocategory &&
      videotags &&
      videolicense &&
      videoorientation &&
      videofile
    ) {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { data, error } = await supabase.storage
        .from(`${process.env.NEXT_PUBLIC_SUPABASE_BUCKET_NAME}`)
        .upload(
          `${
            process.env.NEXT_PUBLIC_SUPABASE_STORAGE_ADMIN_VIDEOS_FOLDER
          }/${videoname}.${videofile.name.split(".")[1]}`,
          videofile,
          {
            cacheControl: "3600",
            upsert: false,
          }
        );
      if (error) throw new Error(error.message);
      else {
        const { data: videoData, error: videoDataError } = await supabase.rpc(
          "insert_video_data",
          {
            p_video_id: `${data.id}`,
            p_name: videoname,
            p_description: videodescription,
            p_path: `${data.path}`,
            p_license: videolicense,
            p_orientation: videoorientation,
            p_tag_ids: videotags,
            p_category_ids: videocategory,
          }
        );
        if (videoDataError) throw new Error(videoDataError.message);
        else {
          console.log("Video data inserted successfully:", videoData);
        }
      }
    }
  } catch (error) {
    console.error("Error uploading file:", error);
  } finally {
    return {
      videoname,
      videodescription,
      videocategory,
      videotags,
      videolicense,
      videoorientation,
      videofile,
    };
  }
}

export async function handleVideoDetailsSubmit(
  videoId: string,
  videoName: string,
  videoDescription: string,
  videoPath: string,
  videoFullPath: string
) {
  try {
    const supabase = await createClient();
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { data, error } = await supabase
      .from("video_details")
      .insert([
        {
          video_id: videoId,
          name: videoName,
          description: videoDescription,
          path: videoPath,
          fullpath: videoFullPath,
        },
      ])
      .select();
    if (error) throw new Error(error.message);
  } catch (error) {
    console.error("Error updating video details:", error);
  }
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export async function handleVideoDelete(videoId: string, formData: FormData) {
  try {
    const supabase = await createClient();
    console.log("videoId", videoId);
    const { data:videoData,error:videoDataError } = await supabase
  .from('video_details')
  .delete()
  .eq('video_id', videoId)
  .select();
    if (videoDataError) throw new Error(videoDataError.message);
    const { data, error } = await supabase.storage
      .from(`${process.env.NEXT_PUBLIC_SUPABASE_BUCKET_NAME}`)
      .remove([videoData[0].path]);
      if(error) throw new Error(error.message);
      console.log("Video deleted successfully:", data);
       revalidateTag(videoId);
       permanentRedirect("/admin/dashboard/uploads/videos"); 
  } catch (error) {
    console.error("Error deleting video:", error);
  }
}
