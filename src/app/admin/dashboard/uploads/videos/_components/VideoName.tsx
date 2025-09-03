"use client";
import { Label, TextInput } from 'flowbite-react';
import React, { memo,useState } from 'react';

const VideoName=()=>{
  const [error,setError]=useState<string | null>(null);
  const [val,setVal]=useState<string>("");
  function handleInputNameValidate(e:React.ChangeEvent<HTMLInputElement>){
    const inputValue=e.target.value; 
    setVal(inputValue);
    setError(null);
    const nameRegex=/^[a-zA-Z0-9\s\-_]+$/;
    if(!nameRegex.test(inputValue)){
      setError("Video name can only contain letters, numbers, spaces, hyphens, and underscores.");
    }
    if(inputValue.length<3 || inputValue.length>50){
      setError("Video name should be at least 3 and atmost 50 characters long.");
    }
  }

return (
          <div>
            <div className="my-2 block">
              <Label
                className="after:ml-0.5 after:text-red-500 after:content-['*'] text-gray-400"
                htmlFor="videoname"
              >
                Video Name
              </Label>
            </div>
            <TextInput
              id="videoname"
              name="videoname"
              type="text"
              placeholder="Enter Video Name"
              onChange={handleInputNameValidate}
              onFocus={handleInputNameValidate}
              onBlur={()=>setError(null)}
              required
            />
            {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
          </div>
  )
}

export default memo(VideoName);