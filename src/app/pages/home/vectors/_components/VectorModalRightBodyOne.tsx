"use client";
import React from 'react';
import useVectorModal from '@/context/useVectorModal';
import VectorModalRightBodyOneLikesSharesDownloads from './VectorModalRightBodyOneLikesSharesDownloads';

const VectorModalRightBodyOne=()=>{

    const {selectedVector} = useVectorModal();
    if (!selectedVector) return null;
   
  return (  <div className="flex xl:hidden flex-col items-start justify-between ">
             <VectorModalRightBodyOneLikesSharesDownloads/>
                  <div className=" m-0.5 p-1 flex flex-row items-center justify-start ">
                    <h3 className="text-sm font-bold text-black font-primary">Name</h3>
                    &nbsp;&nbsp;
                    <span className="text-xs font-normal text-wrap text-black font-primary">
                      {selectedVector.name}
                    </span>
                  </div>
                  <div className=" m-0.5 p-1 ">
                    <h3 className="text-sm font-primary font-bold text-black">Description</h3>
                    <p className="text-xs text-justify font-normal  font-primary text-wrap text-black">
                      {selectedVector.description}
                    </p>
                  </div>          
                </div>
  )
}

export default VectorModalRightBodyOne