import { createClient } from "@/utils/supabase/client";
import { Label } from "flowbite-react";
import { nanoid } from "nanoid";
import React, { memo, useEffect, useState } from "react";

const VideoTags = () => {
  const [tags, setTags] = useState<unknown[]>([]);
  const [error,setError]=useState<string | null>(null);
  async function getTags() {
    const supabase = createClient();
    const { data, error } = await supabase.from("tags").select("*");
    if (error) throw new Error(error.message);
    else {
      setTags(data);
    }
  }

    function handleTagsValidation(e: React.ChangeEvent<HTMLSelectElement>) {
      if(!e.target) return;
      setError(null);
      const selectedOptions = Array.from(e.target.selectedOptions).map(
        (option) => option.value
      );
      if(selectedOptions.length===0){
        setError("Please select at least one category.");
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
        onChange={handleTagsValidation}
        onFocus={handleTagsValidation}
        onBlur={()=>setError(null)}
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
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
};

export default memo(VideoTags);
