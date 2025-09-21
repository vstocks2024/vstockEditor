"use client";
import { Label } from 'flowbite-react';
import React, { ChangeEvent, memo, useState } from 'react'

const Discount=()=> {
  const [error,setError]=useState<string>("");
 function handleDiscountValidate(e:ChangeEvent<HTMLInputElement>){
     if(!e.target) return;
    if(parseFloat(e.target.value)<0 || parseFloat(e.target.value)>100){
      setError("Enter any discount between 0 to 100 percent");
    }
    else{
      setError("");
    }
 }
  return (
        <div>
          <div className="my-2 block">
            <Label
              className="after:ml-0.5 after:text-red-500 after:content-['*'] text-black/80"
              htmlFor="discount"
            >
              Discount
            </Label>
          </div>
          <div className="flex flex-row items-center justify-between">
            <input
            onChange={handleDiscountValidate}
            placeholder='Enter discount'
              className="w-[600px] cursor-pointer text-black/80 rounded-md px-2 py-1.5 border-gray-800 border focus:outline-none"
              id="discount"
              name="discount"
              type="text"
              required
              autoComplete="off"
            />
          </div>
          {error && <p className="text-red-500 text-sm my-1">{error}</p>}
        </div>
  )
}

export default memo(Discount);