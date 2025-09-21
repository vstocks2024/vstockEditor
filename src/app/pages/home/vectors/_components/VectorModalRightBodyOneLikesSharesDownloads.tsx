"use client";
import React from 'react'
import VectorModalRightBodyOneLikeBtn from './VectorModalRightBodyOneLikeBtn'
import VectorModalRightBodyOneLikes from './VectorModalRightBodyOneLikes'
import VectorModalRightBodyOneShareBtn from './VectorModalRightBodyOneShareBtn'
import VectorModalRightBodyOneShares from './VectorModalRightBodyOneShares'
import VectorModalRightBodyOneDownloadBtn from './VectorModalRightBodyOneDownloadBtn'
import VectorModalRightBodyOneDownloads from './VectorModalRightBodyOneDownloads'
import VectorModalRightBodyOneJPEGSVGAIDownload from './VectorModalRightBodyOneJPEGSVGAIDownload';

const VectorModalRightBodyOneLikesSharesDownloads=()=> {
  return (
    <div className='m-0.5 p-1 flex flex-row items-center justify-start space-x-2.5'>
       <div className='flex flex-row items-center justify-start space-x-1'>
        <VectorModalRightBodyOneLikeBtn/>
        <VectorModalRightBodyOneLikes/>
       </div>
       <div className='flex flex-row items-center justify-start space-x-1'>
        <VectorModalRightBodyOneShareBtn/>
        <VectorModalRightBodyOneShares/>
       </div>
       <div className='flex flex-row items-center justify-start space-x-1'>
        <VectorModalRightBodyOneDownloadBtn/>
        <VectorModalRightBodyOneDownloads/>
       </div>
    </div>
  )
}

export default VectorModalRightBodyOneLikesSharesDownloads