"use client";
import React, { memo } from 'react'
import RightOneMp4Download from './RightOneMp4Download';
import RightOneShareLink from './RightOneShareLink';
import RightOneLikeBtn from './RightOneLikeBtn';
import RightOneLikesCount from './RightOneLikesCount';
import RightOneSharesCount from './RightOneSharesCount';
import RightOneDownloadsCount from './RightOneDownloadsCount';

const RightOneLikeShareDownload=()=>{
  return (<div className='flex flex-row items-center justify-start space-x-2.5 mx-0.5 my-1'>
                <div className='flex flex-row items-center justify-center space-x-1'><RightOneLikeBtn/><RightOneLikesCount/></div>
                <div className='flex flex-row items-center justify-center space-x-1'><RightOneShareLink/><RightOneSharesCount/></div>
                <div className='flex flex-row items-center justify-center space-x-1'><RightOneMp4Download/><RightOneDownloadsCount/></div>
  </div>)
}

export default memo(RightOneLikeShareDownload);