/* eslint-disable @next/next/no-img-element */
import { createClient } from "@/utils/supabase/server";
import Link from "next/link";
import React, { memo } from "react";
// import Image from "next/image";

const CategoryVectorLink = async () => {
  const supabase = await createClient();
  const { data: vectorName, error } = await supabase.rpc(
    "select_random_jpeg_path"
  );
  if (error) {
    console.error("Error fetching random JPEG path:", error);
    throw new Error(error.message);
  }
  const {
    data: { publicUrl },
  } = supabase.storage
    .from(`${process.env.NEXT_PUBLIC_SUPABASE_BUCKET_NAME}`)
    .getPublicUrl(`${vectorName}`);
    

  return (
    <Link href={`/pages/home/vectors?page=1`} prefetch={true} className="group block">
      <div className="cursor-pointer flex flex-col items-center justify-between gap-4 md:gap-6">
        <div className="w-[220px] h-[132px] sm:w-[250px] sm:h-[142px] overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-muted)] shadow-[var(--shadow-card)] group-hover:shadow-[var(--shadow-card-hover)] transition-shadow">
          <img
            className="w-full h-full object-cover"
            src={publicUrl || "../../images/ne1.svg"}
            alt="Vector Graphics"
          />
        </div>
        <h3 className="text-center font-medium text-[var(--color-text-primary)] text-base sm:text-lg group-hover:font-semibold transition-colors">
          Vectors
        </h3>
      </div>
    </Link>
  );
};

export default memo(CategoryVectorLink);
