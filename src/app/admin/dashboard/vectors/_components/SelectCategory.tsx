"use client";
import { memo, useState, useEffect } from "react";
import { createClient } from "@/utils/supabase/client";
import { nanoid } from "nanoid";
import { Label } from "flowbite-react";

const SelectCategory = () => {
  const [category, setCategory] = useState<unknown[]>([]);
  const [error,setError]=useState<string | null>(null);
  async function handleSelectCategory() {
    const supabase = createClient();
    const { data, error } = await supabase.from("category").select("*");
    if (error) throw new Error("Categories can't be fetched");
    setCategory(data);
  }
    function handleCategoryValidation(e: React.ChangeEvent<HTMLSelectElement>) {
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
    handleSelectCategory();
  }, []);

  return (
    <div>
          <div className="my-2 block">
              <Label
                className=" after:ml-0.5 after:text-red-500 after:content-['*'] text-gray-400"
                htmlFor="selectcategory"
              >
                Select Category
              </Label>
            </div>
      <select
         onChange={handleCategoryValidation}
        onFocus={handleCategoryValidation}
        onBlur={()=>setError(null)}
      required id="vectorcategories" 
      name="vectorcategories" 
      className="w-[300px] rounded-md px-2 py-1 border-gray-800 border h-[200px]" 
      multiple>
        {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        category.map((item:any) => {
          return (
            <option key={nanoid().toString()} value={`${item.id}`}>
              {item.name}
            </option>
          );
        })
        }
      </select>
    </div>
  );
};

export default memo(SelectCategory);
