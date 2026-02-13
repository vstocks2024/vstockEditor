"use server";

import { createClient } from "@/utils/supabase/server";
import { revalidatePath } from "next/cache";

type PrevStateType = {
  name?: string;
  image?: string;
  status?: string;
  statusCode?: number;
  message?: string;
} | null;

export async function handleSubscriptionCategoryData(
  prevState: PrevStateType,
  formData: FormData
): Promise<PrevStateType> {
  const supabase = await createClient();

  const name = formData.get("name") as string | null;
  const image = formData.get("image") as File | null;

  try {
    if (!name || !image) {
      return {
        status: "Error",
        statusCode: 400,
        message: "Please enter valid data in both fields",
      };
    }

    // Upload image
    const fileName = `${image.name.split(".")[0]}_${Date.now()}.${
      image.name.split(".")[1]
    }`;

    const { data, error } = await supabase.storage
      .from(process.env.NEXT_PUBLIC_SUPABASE_BUCKET_NAME!)
      .upload(`admin_subscription_category/${fileName}`, image, {
        cacheControl: "3600",
        upsert: false,
      });

    if (error || !data) {
      return {
        status: "Error",
        statusCode: 400,
        message: error?.message || "Upload failed",
      };
    }

    // Insert into DB
    const { error: insertError } = await supabase
      .from("subscription_category")
      .insert({
        subscription_category_id: data.id,
        name,
        path: data.path,
      });

    // If DB insert fails → delete uploaded image
    if (insertError) {
      await supabase.storage
        .from(process.env.NEXT_PUBLIC_SUPABASE_BUCKET_NAME!)
        .remove([data.path]);

      return {
        status: "Error",
        statusCode: 400,
        message: insertError.message,
      };
    }

    revalidatePath("/admin/dashboard/subscription/category/new");

    return {
      name,
      status: "OK",
      statusCode: 200,
      message: `${name} Category Successfully Created`,
    };
  } catch (error) {
    console.error(error);
    return {
      status: "Error",
      statusCode: 400,
      message: "Something went wrong",
    };
  }
}

// DELETE FUNCTION
export async function handleSubscriptionCategoryDelete(
  imagePath: string
) {
  try {
    const supabase = await createClient();

    const { error } = await supabase.storage
      .from(process.env.NEXT_PUBLIC_SUPABASE_BUCKET_NAME!)
      .remove([imagePath]);

    if (error) {
      console.error("Storage delete error:", error.message);
    }

    revalidatePath("/admin/dashboard/subscription/category");
  } catch (error) {
    console.error("Error deleting category:", error);
  }
}
