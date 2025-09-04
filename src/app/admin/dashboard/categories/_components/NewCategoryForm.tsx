"use client";
import { memo, useEffect, useState } from "react";
import { useFormState  } from "react-dom";
import { Button, Label, Textarea, TextInput } from "flowbite-react";
import { handleCategoryFormSubmit } from "@/actions/admin/dashboard/category";
import { SubmitButton } from "./SubmitButton";
const initialState = {
  status: "",
  statusCode: 0,
  message: ""
};

const NewCategoryForm = () => {
  
  const [val,setVal]=useState<object>({categoryname:"",categorydescription:""});
  const [error1,setError1]=useState<string | null>(null);
  const [error2,setError2]=useState<string | null>(null);
  
  useEffect(()=>{

  },[val]);

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [state, formAction ] = useFormState(
    handleCategoryFormSubmit,
    initialState
  );

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  function handleCategoryNameValidation(e:any){
    const inputValue=e.target.value; 
    setVal({...val,categoryname:inputValue});
    setError1(null);
    const nameRegex=/^[a-zA-Z0-9\s\-_]+$/;
    if(!nameRegex.test(inputValue)){
      setError1("Category name can only contain letters, numbers, spaces, hyphens, and underscores.");
    }
    if(inputValue.length<3 || inputValue.length>50){
      setError1("Category name should be at least 3 and atmost 50 characters long.");
    }
  }
 
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  function handleCategoryDescriptionValidation(e:any){
    const inputValue=e.target.value; 
    setVal({...val,categorydescription:inputValue});
    setError2(null);
    if(inputValue.length<50 || inputValue.length>500){
      setError2("Category Description should be at least 50 and atmost 500 characters long.");
    }
  }
  

  return (
    <>
    <form
      action={formAction}
      className="mx-2 my-2 p-4 w-full flex-col  gap-4 border-2  rounded-md border-gray-400"
    >
      <div>
        <div className="my-2 block">
          <Label className=" after:ml-0.5 after:text-red-500 after:content-['*'] text-black/80"
           htmlFor="categoryname">Category Name</Label>
        </div>
        <TextInput
        onChange={handleCategoryNameValidation}
        onFocus={handleCategoryNameValidation}
        // onBlur={()=>setError1(null)}
         className="w-[80%]"
          id="categoryname"
          name="categoryname"
          type="text"
          placeholder="Enter Category Name"
          required
        />
        {error1 && <p className="mt-1 text-sm text-red-600">{error1}</p>}
      </div>
      <div>
        <div className="my-2 block">
          <Label className=" after:ml-0.5 after:text-red-500 after:content-['*'] text-gray-400"
            htmlFor="categorydescription">Category Description</Label>
        </div>
        <Textarea
         onChange={handleCategoryDescriptionValidation}
         onFocus={handleCategoryDescriptionValidation}
        //  onBlur={()=>setError2(null)}
         className="h-[120px]  resize-none w-[80%]"
          id="categorydescription"
          name="categorydescription"
          placeholder="Enter Category Description"
          required
        />
        {error2 && <p className="mt-1 text-sm text-red-600">{error2}</p>}
      </div>

      <div className="flex flex-row my-2.5 items-center space-x-4">
      <SubmitButton/>
        <Button outline className="w-[200px]" type="reset">
          Reset
        </Button>
      </div>
    </form>
    <div>
   { state &&  <p className={`mt-1 text-sm ${state.status==="OK" ? " text-green-500" :"text-red-500"}`}> { typeof state?.message === "string" ? state?.message : "" } </p>}
    </div>
    </>
  );
};

export default NewCategoryForm;
