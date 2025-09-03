import { Label, Textarea } from 'flowbite-react'
import React, { useState } from 'react'

function VectorDescription() {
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
                className=" after:ml-0.5 after:text-red-500 after:content-['*'] text-gray-400"
                htmlFor="vectordescription"
              >
                Vector Description
              </Label>
            </div>
            <Textarea
            onChange={handleInputDescriptionValidate}
            onFocus={handleInputDescriptionValidate}
            onBlur={()=>setError(null)}
            className="h-[120px] resize-none w-full"
              id="vectordescription"
              name="vectordescription"
              placeholder="Enter Vector Description"
              required
            />
            {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
          </div>
  )
}

export default VectorDescription