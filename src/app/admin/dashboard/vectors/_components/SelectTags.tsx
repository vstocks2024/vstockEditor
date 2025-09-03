"use client";
import { memo, useState, useEffect } from "react";
import { createClient } from "@/utils/supabase/client";
import { nanoid } from "nanoid";
import { Label } from "flowbite-react";

const SelectTags = () => {
  const [tags, setTags] = useState<unknown[]>([]);
  const [error,setError]=useState<string | null>(null);

  async function handleSelectTags() {
    const supabase = createClient();
    const { data, error } = await supabase.from("tags").select("*");
    if (error) throw new Error("Tags can't be fetched");
    setTags(data);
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
    handleSelectTags();
  }, []);

  return (
          <div>
            <div className="my-2 block">
              <Label
                className=" after:ml-0.5 after:text-red-500 after:content-['*'] text-gray-400"
                htmlFor="selecttags"
              >
                Select Tags
              </Label>
            </div>
      <select
              onChange={handleTagsValidation}
        onFocus={handleTagsValidation}
        onBlur={()=>setError(null)}
         required name="vectortags" className="w-[300px] h-[200px] rounded-md px-2 py-1 border border-gray-800" multiple>
        {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        tags.map((item:any) => {
          return (
            <option key={nanoid().toString()} value={`${item.id}`}>
              {item.name}
            </option>
          );
        })
        }
      </select>
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>

  );
};

export default memo(SelectTags);
