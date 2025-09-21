import { Label } from 'flowbite-react'
import React, { ChangeEvent, memo, useState } from 'react'

const CategoryName=()=>{
  const [error,setError]=useState<string>("");
  function handleCategoryName(e:ChangeEvent<HTMLInputElement>){
    if(!e.target) return;
    if(e.target.value.length<2 || e.target.value.length>70){
      setError("Length of subscription category name should be between 2 to 70 characters");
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
              htmlFor="name"
            >
              Category Name
            </Label>
          </div>
          <div className="flex flex-row items-center justify-between">
            <input
            onChange={handleCategoryName}
              placeholder="Enter category name"
              className="w-[80%] cursor-pointer rounded-md px-2 py-1.5 border  focus:outline-none border-gray-800" 
              id="name"
              name="name"
              type="text"
              required
              autoComplete='off'
            />
          </div>
          {error && <p className="text-red-500 text-sm my-1">{error}</p>}
        </div>
  )
}

export default memo(CategoryName);