"use client";
import React from "react";
import  { useEffect, useState } from 'react'

const VectorModalRightBodyOneLikes=()=>{
  const [likes,setLikes]=useState(0);
   

  useEffect(()=>{},[])
   return (
    <div className='flex flex-row items-center justify-center space-x-1'>
      <span className='text-sm'>{likes}</span>
      <span className='text-sm'>likes</span>
      </div>
  )
}

export default VectorModalRightBodyOneLikes