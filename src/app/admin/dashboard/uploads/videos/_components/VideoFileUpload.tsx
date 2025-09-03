"use client";
import { FileInput, Label } from "flowbite-react";
import { memo, useState } from "react";

const VideoFileUpload=()=>{
  const [error,setError]=useState<string | null>(null);
  function handlleFileSizeValidation(e:React.ChangeEvent<HTMLInputElement>){
    if(!e.target.files) return;
    const file = e.target.files[0];
    const maxSizeInBytes = 5 * 1024 * 1024;
    if (file.size > maxSizeInBytes) {
      setError("File size exceeds the 5MB limit.");
      e.target.value = "";
    }
    else{
      setError(null);
    }
  }
  return (
    <div className="space-y-5">
        <Label className=" after:ml-0.5 after:text-red-500 after:content-['*'] text-gray-400 my-2 block" htmlFor="videofile">
         Upload Video File 
        </Label>
        <FileInput onFocus={handlleFileSizeValidation} onBlur={handlleFileSizeValidation} onChange={handlleFileSizeValidation} required className="focus:outline-none border-none cursor-pointer"  name="videofile" sizing="lg" />
        {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
}


export default memo(VideoFileUpload);