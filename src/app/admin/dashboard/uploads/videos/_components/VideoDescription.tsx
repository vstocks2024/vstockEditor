import { Label, Textarea } from 'flowbite-react'
import React, { memo, useState } from 'react'

const VideoDescription=()=> {
    const [error,setError]=useState<string | null>(null);
    const [val,setVal]=useState<string>("");
    function handleInputDescriptionValidate(e:React.ChangeEvent<HTMLTextAreaElement>){
      const inputValue=e.target.value; 
      setVal(inputValue);
      setError(null);
      if(inputValue.length<50 || inputValue.length>500){
        setError("Video name should be at least 50 and atmost 500 characters long.");
      }
    }
  return (
         <div>
           <div className="my-2 block">
             <Label
               className="after:ml-0.5 after:text-red-500 after:content-['*'] text-gray-400"
               htmlFor="videodescription"
             >
               Video Description
             </Label>
           </div>
           <Textarea
            onChange={handleInputDescriptionValidate}
            onFocus={handleInputDescriptionValidate}
            onBlur={()=>setError(null)}
             className=" w-full h-[150px]  resize-none "
             id="videodescription"
             name="videodescription"
             placeholder="Enter Video Description"
             required
           />
            {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
         </div>
  )
}

export default  memo(VideoDescription);