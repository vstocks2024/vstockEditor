"use client";
import React, {  useActionState, useState } from "react";
import { Button, Label, Textarea, TextInput } from "flowbite-react";
import { handleTagsFormSubmit } from "@/actions/admin/dashboard/tags";
const initialState = {
  tagname: undefined,
  tagdescription: undefined,
  status:undefined,
  statusCode: undefined,
  message:undefined
};

const NewTagsForm = () => {
  const [val,setVal]=useState<object>({tagname:"",tagdescription:""});
  const [error1,setError1]=useState<string | null>(null);
  const [error2,setError2]=useState<string | null>(null);
  


  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [data, action, pending] = useActionState(
    handleTagsFormSubmit,
    initialState
  );


    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  function handleTagNameValidation(e:React.ChangeEvent<HTMLInputElement>){
    const inputValue=e.target.value; 
    setVal({...val,tagname:inputValue});
    
    setError1(null);
    const nameRegex=/^[a-zA-Z0-9\s\-_]+$/;
    if(!nameRegex.test(inputValue)){
      setError1("Tag name can only contain letters, numbers, spaces, hyphens, and underscores.");
    }
    if(inputValue.length<3 || inputValue.length>50){
      setError1("Tag name should be at least 3 and atmost 50 characters long.");
    }
  }
 
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  function handleTagDescriptionValidation(e:React.ChangeEvent<HTMLTextAreaElement>){
    const inputValue=e.target.value; 
    setVal({...val,tagdescription:inputValue});
    setError2(null);
    if(inputValue.length<50 || inputValue.length>500){
      setError2("Tag Description should be at least 50 and atmost 500 characters long.");
    }
  }
  
  return (<div>
    <form
      action={action}
      className="mx-2 my-2 p-4 w-full flex flex-col  gap-4 border-2  rounded-md border-gray-400"
    >
      <div>
        <div className="my-2 block">
          <Label 
          className=" after:ml-0.5 after:text-red-500 after:content-['*'] text-gray-400"
          htmlFor="vectorname">Tag Name</Label>
        </div>
        <TextInput
        onChange={handleTagNameValidation}
        onFocus={handleTagNameValidation}
        className="w-[80%]"
          id="tagname"
          name="tagname"
          type="text"
          placeholder="Enter Category Name"
          required
        />
        {error1 && <p className="mt-1 text-sm text-red-600">{error1}</p>}
      </div>
      <div>
        <div className="my-2 block">
          <Label 
          className="after:ml-0.5 after:text-red-500 after:content-['*'] text-gray-400"
          htmlFor="vectordescription">Tag Description</Label>
        </div>
        <Textarea
        onChange={handleTagDescriptionValidation}
        onFocus={handleTagDescriptionValidation}
          id="tagdescription"
          name="tagdescription"
          className="w-[80%] h-[120px] resize-none"
          placeholder="Enter Category Description"
          required
        />
        {error2 && <p className="mt-1 text-sm text-red-600">{error2}</p>}
      </div>

      <div className="flex flex-row my-2 items-center space-x-4">
        <Button
          className={`${pending ? "cursor-wait" : "cursor-pointer"} w-[200px]`}
          disabled={pending}
          type="submit"
        >
          {pending ? "Submitting" : "Submit"}
        </Button>
        <Button outline className="w-[200px]" type="reset">
          Reset
        </Button>
      </div>
    </form>
    {data?.status && <p className={`${data.status==="OK" ?  "text-green-500":"text-red-500"} text-sm`}>{data?.message}</p> }
    </div>
  );
};

export default NewTagsForm;
