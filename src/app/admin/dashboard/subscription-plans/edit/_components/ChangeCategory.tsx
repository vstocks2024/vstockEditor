"use client";
import React, { memo, useEffect, useState } from 'react';
import { Label, Radio } from 'flowbite-react';
import { useParams } from 'next/navigation';
import supabase from '@/utils/supabase/supabaseBrowserClient';
import { nanoid } from 'nanoid';

const ChangeCategory = () => {

  const params = useParams<{ planId: string }>();
  const [selectedCategory, setSelectedCategory] = useState<string>("");

  const handleCategoryChange = async ( e: React.ChangeEvent<HTMLInputElement>) => {
    console.log(e.target.value);
    console.log(params.planId);
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { data, error } = await supabase
      .from("subscription_plan")
      .update({ category: e.target.value.toString() ,updated_at: new Date() })
      .eq("plan_id", params.planId)
      .select();
    if (error) throw new Error(error.message);
    setSelectedCategory(e.target.value);
  };

    async function getChangeCategory() {
    const { data, error } = await supabase
      .from("subscription_plan")
      .select("category")
      .eq("plan_id", params.planId);
    if (error) throw new Error(error.message);
    setSelectedCategory(data[0].category);
  }

  useEffect(() => {
    getChangeCategory();
  }, []);

  return (
    <div className='my-2'>
      <div className="my-2 block">
        <Label
          className=" after:ml-0.5 after:text-red-500 after:content-['*']  text-black/80"
          htmlFor="changecategory"
        >
          Change Category
        </Label>
      </div>

      <div className="flex flex-row  items-center justify-start space-x-4">
        <div key={nanoid().toString()} className="flex flex-row justify-center items-center gap-2">
          <Radio
            className="cursor-pointer"
            name="free"
            value="free"
            checked={selectedCategory === "free"}
            onChange={handleCategoryChange}
          />
          <Label htmlFor="free">Free</Label>
        </div>
        <div key={nanoid().toString()} className="flex  flex-row  justify-center items-center gap-2">
          <Radio
            className="cursor-pointer"
            name="basic"
            value="basic"
            checked={selectedCategory === "basic"}
            onChange={handleCategoryChange}
          />
          <Label htmlFor="basic">Basic</Label>
        </div>
        <div key={nanoid().toString()} className="flex flex-row justify-center items-center gap-2">
          <Radio
            className="cursor-pointer"
            name="pro"
            value="pro"
            checked={selectedCategory === "pro"}
            onChange={handleCategoryChange}
          />
          <Label htmlFor="pro">Pro</Label>
        </div>
      </div>
    </div>
  );
}

export default memo(ChangeCategory);