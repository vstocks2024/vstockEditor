import React, { memo } from 'react';
import { createClient } from "@/utils/supabase/client";
import Link from "next/link";
import { useState, useEffect } from "react";

const VectorsCategoryList=()=> {
      const [category, setCategory] = useState<unknown[]>([]);
  const supabase = createClient();
  async function handleCategoryName() {
    const { data, error } = await supabase.from("category").select("*");
    if (error) throw new Error(error.message);
    else{
       setCategory(data);
    }
  }
  
  useEffect(() => {
    handleCategoryName();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <div className="grid grid-cols-3 grid-flow-row-dense gap-2 w-full">
      {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
      {category.map((item: any) => (
        <Link
          className="px-2.5 py-1.5 rounded-md text-[13px] font-medium text-[var(--color-text-primary)] hover:bg-[var(--color-bg-muted)] hover:text-[var(--color-primary)] transition-colors duration-150"
          key={item.id}
          href={`/pages/home/vectors/category/${item.name}?page=1`}
        >
          {item.name}
        </Link>
      ))}
    </div>
  );
}

export default memo(VectorsCategoryList);