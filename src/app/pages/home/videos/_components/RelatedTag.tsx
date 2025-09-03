"use client";
import {  memo, useEffect, useState } from "react";
import { createClient } from "@/utils/supabase/client";
import useVideoModal from "@/context/videos/useVideoModal";
import TagButton from "./TagButton";

const RelatedTag = () => {
  const { selectedVideo } = useVideoModal();
  const [tags, setTags] = useState<unknown[]>([]);
  async function getRelatedTags() {
    try{
    const supabase = createClient();
    const { data: tagsData, error: tagsError } = await supabase
      .from("video_tags_view")
      .select("*")
      .eq(`video_id`, `${selectedVideo.video_id}`);
    if (tagsError) throw new Error(tagsError.message);
    setTags(tagsData);
  }
  catch(error){
    console.log(error);
    throw error;
  }
  }

  useEffect(() => {
    getRelatedTags();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedVideo]);

  return (
    <>
      <div className=" m-0.5 flex flex-col">
        <div className=" m-0.5 ">
          <h6 className="text-[14px] my-1 mx-1  font-semibold font-primary ">Related Tags</h6>
          <div className="flex flex-row items-center justify-start gap-2 md:gap-x-4 md:gap-y-2 flex-wrap">
            {tags &&
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              tags.map((item: any) => {
                return <TagButton key={item.tag_id} tag={item.tag_name} />;
              })}
          </div>
        </div>
      </div>
    </>
  );
};

export default memo(RelatedTag);
