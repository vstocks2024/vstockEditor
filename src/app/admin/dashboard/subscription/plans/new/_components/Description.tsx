"use client";
import { Label } from 'flowbite-react';
import React, { memo, useState } from 'react'

const Description=()=> {
  const [error,setError]=useState<string>("");
 function handleDescriptionValidation(e:React.ChangeEvent<HTMLTextAreaElement>){
     if(!e.target) return;
    if(e.target.value.trim().length<50 || e.target.value.trim().length>500){
      setError("Length of description should be between 50 to 500 characters only");
    }
    else{
      setError("");
    }
 }
  
  return (
        <div>
          <div className="my-2 block">
            <Label
              className="after:ml-0.5 after:text-red-500 after:content-['*'] text-gray-400"
              htmlFor="description"
            >
              Description
            </Label>
          </div>
          <div className="flex flex-row items-center justify-between">
            <textarea
              rows={8}
              onChange={handleDescriptionValidation}
            placeholder='Enter description'
              className="w-[600px] cursor-pointer resize-none  rounded-md px-2 py-1.5 border-gray-800 border focus:outline-none"
              id="description"
              name="description"
              autoComplete="off"
              required
            />
          </div>
          {error && <p className="text-red-500 text-sm my-1">{error}</p>}
        </div>
  )
}

export default memo(Description);