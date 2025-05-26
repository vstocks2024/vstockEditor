import React, { memo } from 'react';

const Banner = () => {
  return (<video className='w-full h-[305px] object-cover'
    autoPlay muted loop playsInline>
    <source src="/banners/1.mp4" type="video/mp4" />
  </video>
);
};

export default memo(Banner);