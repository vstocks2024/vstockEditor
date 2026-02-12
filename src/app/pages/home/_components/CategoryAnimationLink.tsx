import React, { memo } from 'react';
import Link from "next/link";

const CategoryAnimationLink=()=> {
  return (
    <Link href={`/pages/home/videos?page=1`} prefetch className="group block">
      <div className="cursor-pointer flex flex-col items-center justify-between gap-4 md:gap-6">
        <div className="w-[220px] h-[132px] sm:w-[250px] sm:h-[142px] overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-muted)] shadow-[var(--shadow-card)] group-hover:shadow-[var(--shadow-card-hover)] transition-shadow">
          <video
            width={250}
            height={142}
            className="w-full h-full object-cover"
            src="https://uqmdwdzmfmvegzpietkc.supabase.co/storage/v1/object/public/vstock.bucket.1/admin_animations/animation-1.mp4"
            muted
            loop
            autoPlay
            playsInline
          />
        </div>
        <h3 className="text-center font-medium text-[var(--color-text-primary)] text-base sm:text-lg group-hover:font-semibold transition-colors">
          Videos
        </h3>
      </div>
    </Link>
  );
}

export default memo(CategoryAnimationLink);