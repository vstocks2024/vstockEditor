import React, { memo } from 'react';

const Banner = () => {
  return (
    <div className="relative w-full h-[280px] sm:h-[320px] overflow-hidden">
      <video
        className="w-full h-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        aria-label="Hero banner"
      >
        <source src="https://uqmdwdzmfmvegzpietkc.supabase.co/storage/v1/object/public/vstock.bucket.1/home_banner/Banner-1.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-black/20 pointer-events-none" aria-hidden />
    </div>
  );
};

export default memo(Banner);  