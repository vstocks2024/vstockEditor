"use client";
import useVideoModal from "@/context/videos/useVideoModal";
import { createClient } from "@/utils/supabase/client";
import { memo, Suspense } from "react";
import { useEffect, useState } from "react";
import SimilarVideoCard from "./SimilarVideoCard";
import useVideosData from "@/context/videos/useVideosData";
import Masonry, { ResponsiveMasonry } from "react-responsive-masonry";

const SimilarVideos = () => {
  const { selectedVideo } = useVideoModal();
  const {videos}=useVideosData();
  const [similarVideos, setSimilarVideos] = useState<unknown[]>([]);

  async function  getSimilarVideos(){
    if (!selectedVideo) return;
    try {
      const supabase = createClient();
      const { data: categoryNames, error: categoryNamesError } =
        await supabase
          .from("video_category_view")
          .select("category_name")
          .eq("video_id", `${selectedVideo.video_id}`);
      if (categoryNamesError) throw new Error(categoryNamesError.message);
      else {
        const categoryNamesArray = categoryNames.map(
          (item) => item.category_name
        );
        const { data: videoIdData, error: videoIdDataError } =
          await supabase
            .from("video_category_view")
            .select("video_id")
            .in("category_name", categoryNamesArray);
        if (videoIdDataError) throw new Error(videoIdDataError.message);
        else {

          // After Code
          /////////////////////////
          const commonVideos = videoIdData.filter(obj1 => videos.some((obj2: { video_id: string }) => obj2.video_id === obj1.video_id)).filter((item) => item.video_id !== selectedVideo.video_id);
          const videoIdDataArray = commonVideos.map((item) => item.video_id);
          // console.log(videoIdDataArray);

           ///////////////////////

           //Before Code
          // const videoIdDataArray = videoIdData
            // .map((item) => item.video_id)
            // .filter((item) => item !== selectedVideo.video_id);


          // const { count, error: countError } = await supabase
          //   .from("video_category_view")
          //   .select("*", { count: "exact" });
          // let startIndex = 0;
          // if (countError) throw new Error(countError.message);
          // if (count !== null) {
          //   startIndex = Math.floor(Math.random() * count);
          //   if (startIndex > count - 5) {
          //     startIndex = count - 5;
          //   }
          // }
          const { data: similarVideoData, error: similarVideoDataError } =
            await supabase
              .from("video_details")
              .select("*")
              .in("video_id", videoIdDataArray)
              // .range(startIndex, startIndex + 5);
          if (similarVideoDataError) throw new Error(similarVideoDataError.message);
          else{ 
          // await new Promise(resolve=>setTimeout(resolve,2000));
          setSimilarVideos(similarVideoData);
         }
        }
      }
    } catch (error) {
      console.error("Failed to fetch similar videos:", error);
      throw error;
    }
  };

  useEffect(() => {
    getSimilarVideos();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedVideo]);
  // return (
  //   <div className=" m-0.5">
  //     <h4 className="text-[14px] m-0.5 font-semibold">More like this</h4>
  //     <div className="grid grid-cols-2  gap-1 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-6 2xl:grid-cols-7  m-0.5 p-0.5 ">
  //       {similarVideos && 
  //       // eslint-disable-next-line @typescript-eslint/no-explicit-any
  //       similarVideos.map((item:any)=>{
  //         return(<SimilarVideoCard key={item.video_id} props={{videoId:`${item.video_id}`,jpegPath:`${item.jpeg_path}`}}/>)
  //       })}
  //     </div>
  //   </div>
  // );


  return (
    <div className="m-0.5">
      <h4 className="text-[14px] mx-0.5 mt-0.5 mb-1 font-semibold">More like this</h4>
           <ResponsiveMasonry  
        columnsCountBreakPoints={{
          384: 1,
          512:2,
          640: 2,
          768: 2,
          1024: 3,
          1280: 3,
          1536: 4,
        }}
      >
        <Masonry gutter="" columnsCount={7}>
       {similarVideos && 
   // eslint-disable-next-line @typescript-eslint/no-explicit-any
        similarVideos.map((item:any)=>{
          return (<Suspense key={item.video_id}>
            <SimilarVideoCard  props={{videoId:`${item.video_id}`,videoPath:`${item.path}`}}/>
            </Suspense>)
        })}
        </Masonry>
      </ResponsiveMasonry>
      </div>)
};

export default memo(SimilarVideos);
