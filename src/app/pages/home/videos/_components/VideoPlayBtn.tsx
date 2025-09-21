  "use client";
  import React, { ButtonHTMLAttributes, forwardRef, memo } from 'react';
  import { FaPlay } from "react-icons/fa";
  
  // eslint-disable-next-line react/display-name
  const VideoPlayBtn=forwardRef<HTMLButtonElement,ButtonHTMLAttributes<HTMLButtonElement>>((props,ref)=>{
    return (<button ref={ref} {...props} className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-70 hover:opacity-100 cursor-pointer'>
        <FaPlay color='white' size={40} />
    </button>);
  });
  
  export default memo(VideoPlayBtn);