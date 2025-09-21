"use server";

import { createClient } from "@/utils/supabase/server";

import { revalidatePath } from "next/cache";
import {  redirect } from "next/navigation";

type prevStateType = {
  name: string | undefined;
  image: string | undefined;
  status: string | undefined;
  statusCode: number | undefined;
  message: string | undefined;
} | null;

export async function handleSubscriptionCategoryData(
  prevState: prevStateType,
  formData: FormData
): Promise<prevStateType> {
  const supabase = await createClient();
  const name = (formData.get("name") as string) || undefined;
  const image = (formData.get("image") as File) || undefined;
  
  try {
    if (name === undefined || image === undefined) {
      return {
        name: undefined,
        image: undefined,
        status: "Error",
        statusCode: 400,
        message: "Please enter a valid data in both the fields",
      };
    } else {
      const { data, error } = await supabase.storage
        .from(`${process.env.NEXT_PUBLIC_SUPABASE_BUCKET_NAME!}`)
        .upload(
          `admin_subscription_category/${
            image.name.split(".")[0]
          }_${Date.now()}.${image.name.split(".")[1]}`,
          image,
          {
            cacheControl: "3600",
            upsert: false,
          }
        );
      if (error) {
        return {
          name: undefined,
          image: undefined,
          status: "Error",
          statusCode: 400,
          message: error.message,
        };
      } else {
        const { data: subCatData, error: subCatDataError } = await supabase
          .from("subscription_category")
          .insert({ subscription_category_id:data.id, name: name, path: data.path })
          .select();
        if (subCatDataError) {
          const { data: deleteData, error: deleteDataError } =
            await supabase.storage
              .from(`${process.env.NEXT_PUBLIC_SUPABASE_BUCKET_NAME!}`)
              .remove([`${data.path}`]);
          return {
            name: undefined,
            image: undefined,
            status: "Error",
            statusCode: 400,
            message: subCatDataError.message,
          };
        } else {
           revalidatePath("/admin/dashboard/subscription/category/new");        
          return {
            name: name,
            image: undefined,
            status: "OK",
            statusCode: 200,
            message: `${name} Category Successfully Created`,
          };
        }
      }
    }
  } catch (error) {
    console.log(error);
    return {
      name: undefined,
      image: undefined,
      status: "Error",
      statusCode: 400,
      message: `${error}`,
    };
  }
}




// eslint-disable-next-line @typescript-eslint/no-unused-vars
export async function handleSubscriptionCategoryDelete(imagePath: string, formData: FormData) {
  try {
    const supabase = await createClient();
    
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
          const { data: deleteData, error: deleteDataError } =
            await supabase.storage
              .from(`${process.env.NEXT_PUBLIC_SUPABASE_BUCKET_NAME!}`)
              .remove([`${imagePath}`]);
  
  revalidatePath("/admin/dashboard/subscription/category");
  
  } catch (error) {
    console.error("Error deleting video:", error);
  }
}
