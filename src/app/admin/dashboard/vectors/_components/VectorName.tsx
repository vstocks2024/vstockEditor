import { Label, TextInput } from 'flowbite-react';
import React, { memo, useState } from 'react'

const VectorName=()=> {
    const [error,setError]=useState<string | null>(null);
    const [val,setVal]=useState<string>("");
    function handleInputNameValidate(e:React.ChangeEvent<HTMLInputElement>){
      const inputValue=e.target.value; 
      setVal(inputValue);
      setError(null);
      const nameRegex=/^[a-zA-Z0-9\s\-_]+$/;
      if(inputValue.length<3 || inputValue.length>50){
        setError("Video name should be at least 3 and atmost 50 characters long.");
      }
      if(!nameRegex.test(inputValue)){
        setError("Video name can only contain letters, numbers, spaces, hyphens, and underscores.");
      }
    }
  return (
      <div>
        <div className="my-2 block">
          <Label
            className="after:ml-0.5 after:text-red-500 after:content-['*'] text-gray-400"
            htmlFor="vectorname"
          >
            Vector Name
          </Label>
        </div>
        <TextInput
          onChange={handleInputNameValidate}
          onFocus={handleInputNameValidate}
          onBlur={()=>setError(null)}
          className="w-full"
          id="vectorname"
          name="vectorname"
          type="text"
          placeholder="Enter Vector Name"
          required
        />
        {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
      </div>
  )
}

export default memo(VectorName);