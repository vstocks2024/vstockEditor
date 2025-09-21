"use client";

import React, { memo, useRef, useState } from 'react'

const AdminEmailInput=()=> {
    const [error1,setError1]=useState("");
    const emailRef=useRef<HTMLInputElement>(null);
    function handleEmailInputValidation(e:React.ChangeEvent<HTMLInputElement>){
            const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
            if(!regex.test(e.target.value)){
                setError1("Please enter a valid email Id");
            }
            else{
                setError1("");
            }
     }
  return (
    <>
            <div className="flex flex-col items-start justify-center w-full mb-2">
              <label className="after:ml-0.5 after:text-red-500 after:content-['*']">
                Email
              </label>
              <input
              ref={emailRef}
                name="adminEmail"
                type="email"
                placeholder="Enter Valid Email"
                required
                onChange={handleEmailInputValidation}
                className="border focus:outline-none border-gray-300 rounded p-2 mb-2 w-full"
              />
            {error1 && <span className='text-red-500 text-sm'>{error1}</span>}  
            </div>
            
            </>
  )
}

export default memo(AdminEmailInput);