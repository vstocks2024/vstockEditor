import React, { memo } from 'react'

const RecommendedVideo=()=> {
  return (
    
        <video
                muted
                autoPlay
                loop
                playsInline
                className="w-[264px]  md:w-[565px] aspect-video bg-cover  rounded-[20px]  justify-self-center"
              >
                <source
                  src="https://uqmdwdzmfmvegzpietkc.supabase.co/storage/v1/object/public/vstock.bucket.1/admin_animations/animation-4.mp4"
                  type="video/mp4"
                />
              </video>
  )
}

export default memo(RecommendedVideo);