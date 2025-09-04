"use server";

import { createClient } from "@/utils/supabase/server";
import { revalidatePath } from "next/cache";

type prevStateType = {
  tagname: string | undefined;
  tagdescription: string | undefined;
  status: string | undefined,
  statusCode: number | undefined,
  message: string | undefined
} | null;

export async function handleTagsFormSubmit(
  prevState: prevStateType,
  formData: FormData
): Promise<prevStateType> {
  const tagname = (formData.get("tagname") as string) || undefined;
  const tagdescription =
    (formData.get("tagdescription") as string) || undefined;
  try{

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("tags")
    .insert([{ name: `${tagname}`, description: `${tagdescription}` }])
    .select();
  if (error) {
    console.log(error);
    return {
         tagname,
  tagdescription,
  status:"Error",
  statusCode: 400,
  message: error.message
    }
  }
revalidatePath("/dashboard/tags/new");
return null;
}
catch(error){
  console.log(error);
return {
    tagname,
    tagdescription,
    status:"Error",
    statusCode: 400,
    message: `${error}`
  }
}

}
