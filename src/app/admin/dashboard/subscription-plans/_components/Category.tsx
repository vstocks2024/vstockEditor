"use client";
import { Label, TextInput } from "flowbite-react";
import { useParams } from "next/navigation";
import { memo, useEffect, useState } from "react";
import supabase from "@/utils/supabase/supabaseBrowserClient";

const Category = () => {
  
  const params = useParams<{ pathId: string }>();
  const [category, setCategory] = useState<string>("");
  async function getCategory() {
    const { data, error } = await supabase
      .from("susbscription_plan")
      .select("category")
      .eq("path_id", params.pathId);
    if (error) throw new Error(error.message);
    setCategory(data[0].category);
  }

  useEffect(() => {
    getCategory();
  }, []);
  return (
    <div>
      <div className="my-2 block">
        <Label
          className="after:ml-0.5 after:text-red-500 after:content-['*'] text-black/80"
          htmlFor="category"
        >
          Category
        </Label>
      </div>
      <div className="flex flex-row items-center justify-between">
        <TextInput
          className="w-[90%]"
          disabled
          id="category"
          name="category"
          type="text"
          required
          value={category}
        />
      </div>
    </div>
  );
};

export default memo(Category);


