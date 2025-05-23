import { createClient } from "@/utils/supabase/client";
import { Label } from "flowbite-react";
import { nanoid } from "nanoid";
import React, { memo, useEffect, useState } from "react";

const VideoTags = () => {
  const [tags, setTags] = useState<unknown[]>([]);
  async function getTags() {
    const supabase = createClient();
    const { data, error } = await supabase.from("tags").select("*");
    if (error) throw new Error(error.message);
    else {
      setTags(data);
    }
  }

  useEffect(() => {
    getTags();
  }, []);
  return (
    <div>
      <div className="my-2 block  font-primary">
        <Label
          className="after:ml-0.5 after:text-red-500 after:content-['*'] text-gray-400"
          htmlFor="videotags"
        >
          Video Tags
        </Label>
      </div>
      <div className="">
        <select
        id="videotags"
        name="videotags"
        multiple
        required
          className="w-[40%] h-[200px] border focus:outline-[#2E67DD] p-2 cursor-pointer  rounded-md"
        >
          {tags &&
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            tags.map((item: any) => {
              return (
                <option value={item.id} key={nanoid().toString()}>
                  {item.name}
                </option>
              );
            })}
        </select>
      </div>
    </div>
  );
};

export default memo(VideoTags);
