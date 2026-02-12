"use client";
import React, { memo } from "react";
import { createClient } from "@/utils/supabase/client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";

const VectorsMenuItemContent = () => {
  const [category, setCategory] = useState<unknown[]>([]);
  const supabase = createClient();
  const searchParams=useSearchParams();
  const page = Number(searchParams.get("page") ?? 1);
  async function handleCategoryName() {
    const { data, error } = await supabase.from("category").select("*");
    if (error) throw new Error(error.message);
    else {
      setCategory(data);
    }
  }

  useEffect(() => {
    handleCategoryName();
  }, []);
  return (
    <div className="grid grid-cols-2 grid-flow-row-dense gap-1.5">
      {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
      {category.map((item: any) => (
        <Link
          className="px-2 py-1.5 rounded-md text-xs font-medium text-[var(--color-text-primary)] hover:bg-[var(--color-bg-muted)] hover:text-[var(--color-primary)] transition-colors duration-150"
          key={item.id}
          href={`/pages/home/vectors/category/${item.name}?page=${page}`}
        >
          {item.name}
        </Link>
      ))}
    </div>
  );
};

export default memo(VectorsMenuItemContent);
