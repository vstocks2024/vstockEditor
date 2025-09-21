"use client";
import { memo, useEffect, useState } from "react";
import { nanoid } from "nanoid";
import { Label } from "flowbite-react";
import supabase from "@/utils/supabase/supabaseBrowserClient";

const SelectCategory = () => {
  const [category,setCategory]=useState<unknown[] | null>([]);
  const [error,setError]=useState<string>("");
  function handleSelectCategory(e:React.ChangeEvent<HTMLSelectElement>){
   if(!e.target) return;
   if(e.target.value===undefined){
    setError("Select a  subscription category");
   }
   else{
    setError("");
   }
  }
  useEffect(()=>{
   const fetchCategory=async()=>{
   const { data, error } = await supabase
  .from('subscription_category')
  .select('subscription_category_id,name');
  if(error){
  setError(error.message);
  setCategory([]);
  }
  else{
    setCategory(data);
    setError("");
  }
   }
   fetchCategory();
  },[])
  return (
    <div>
      <div className="my-2 block">
        <Label
          className="after:ml-0.5 after:text-red-500 after:content-['*'] text-gray-400"
          htmlFor="category"
        >
         Select Category
        </Label>
      </div>
      <div className="flex flex-row items-center justify-between">
        <select
        onChange={handleSelectCategory}
        // onFocus={()=>setError("Select a  subscription category")}
          required
          defaultValue={""}
          id="category"
          name="category"
          className="w-[600px] cursor-pointer rounded-md px-2 py-1.5  border-gray-800 border focus:outline-none"
        >
          <option value={""} disabled hidden>
            Choose an option
          </option>
          {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            category?.map((item:any)=>{
              return (  <option key={nanoid().toString()} value={item.subscription_category_id}>
            {    item.name }
          </option>)
            })
          }
        
      
        </select>
      </div>
      {error && <p className="text-red-500 text-sm my-1">{error}</p>}
    </div>
  );
};

export default memo(SelectCategory);
