"use server";
import { createClient } from "@/utils/supabase/server";
import { revalidatePath } from "next/cache";
import { permanentRedirect } from "next/navigation";
import { cookies } from "next/headers";


export async function handleAdminLoginFormSubmit(formData: FormData) {
  try {
    const supabase = await createClient();
    
    const data = {
      email: formData.get("adminEmail")  as string,
      password: formData.get("adminPass") as string,
    };
    const { error } = await supabase.auth.signInWithPassword(data);
    if (error) throw new Error(error.message);
  } catch (error) {
    console.log(error);
  }
  revalidatePath("/", "layout");
  permanentRedirect("/admin/dashboard/users");
}

export async function handleAdminSignout() {
  try {
    const supabase = await createClient();
    const cookieStore = await cookies();
    const { error } = await supabase.auth.signOut();
    if (error) throw new Error(`${error.message}`);
          else {
     cookieStore.getAll().forEach((cookie) => {
          if (cookie.name.startsWith("sb-")) {
            cookieStore.delete(cookie.name);
          }
        });
  }
} catch (error) {
    console.log(error);
    throw error;
  }
  revalidatePath("/", "layout");
  permanentRedirect("/admin/login");
}
