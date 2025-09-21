"use client";
import { FileInput, Label } from "flowbite-react";
import { memo, useState } from "react";

const CategoryImage=()=>{
    
         const [error,setError]=useState("");
       const [message,setMessage]=useState("");
        function handleFileInput(e:React.ChangeEvent<HTMLInputElement>){
         const file=e.target.files?.[0];
         console.log(file?.name);
         console.log(file?.type);
         if((file?.type==="image/png" && file?.name.endsWith(".png")) || (file?.type==="image/jpeg" && file?.name.endsWith(".jpg")) || (file?.type==="image/jpeg" && file?.name.endsWith(".jpeg"))){
         // eslint-disable-next-line @typescript-eslint/no-unused-expressions
         if(file?.size ===undefined)  {
           setError("Please select a valid svg file of size between 1KB to 5MB");
           setTimeout(()=>{
     setMessage("");
     setError("");
     },15000);
         }else{
     setMessage(`File of Size ${(file.size/1024).toFixed(2)}KB is selected`);
     setTimeout(()=>{
     setMessage("");
     setError("");
     },5000);
         } 
        }
        else{
       setError("Please select an SVG file only between 1KB to 5MB size");
     setTimeout(()=>{
     setMessage("");
     setError("");
     },15000);
        }
       }
  return (
    <div>
    <div className="space-y-5 w-[80%]">
        <Label className=" after:ml-0.5 after:text-red-500 after:content-['*'] text-gray-400 my-2 block" htmlFor="vectorfile">
         Category Image
        </Label>
        <FileInput onChange={handleFileInput} required name="image" id="image" sizing="lg" />
    </div>
          {message && <p className="text-green-500 text-sm my-1">{message}</p>}
      {error && <p className="text-red-500 text-sm my-1">{error}</p>}
      </div>
  );
}


export default memo(CategoryImage);

