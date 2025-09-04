"use server";

import { createClient } from "@/utils/supabase/server";

// type prevStateType = {
//   categoryname: string | undefined;
//   categorydescription: string | undefined;
// };

export async function handleCategoryFormSubmit(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  prevState: any,
  formData: FormData
)
//: Promise<prevStateType> 
{
  try{
  const categoryname = (formData.get("categoryname") as string) || undefined;
  const categorydescription =  (formData.get("categorydescription") as string) || undefined;
  if( categoryname===undefined){
    return {
      status:"Error",
      statusCode:400,
      message:"Category Name is invalid"
    }
  }
  if(categorydescription===undefined){
    return {
        status:"Error",
      statusCode:400,
      message:"Category Description  is invalid"
    }
  }
  const supabase = await createClient();  
  const { data, error } = await supabase.from('category').insert([{ name: `${categoryname}`, description: `${categorydescription}` }]).select()
  if (error) {
      return {
              status:"Error",
      statusCode:400,
 message:error.message
  };
  }
  console.log(data);
  return {
          status:"OK",
      statusCode:200,
 message:"Category Created Successfully"
  };
}
catch(error){
  console.log(error);
  return {
          status:"Error",
      statusCode:400,
 message:error
  }
}
}
