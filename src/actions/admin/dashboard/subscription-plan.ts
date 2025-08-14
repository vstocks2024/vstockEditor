"use server";
import { createClient } from "@/utils/supabase/server";
import { revalidateTag } from "next/cache";
import { permanentRedirect } from "next/navigation";

type prevStateType = {
  category: string | undefined,
  duration: string | undefined,
  price: string | undefined,
  discount: string | undefined,
  description: string | undefined,
};


export async function handleNewSubscriptionPlanSubmitForm(  prevState: prevStateType,
  formData: FormData
): Promise<prevStateType> {
  try {
    const supabase = await createClient();
  const category=formData.get("category") as string || undefined;
  const duration= formData.get("duration") as string || undefined;
 const  price= formData.get("price") as string || undefined;
  const discount= formData.get("discount") as string || undefined;
 const description= formData.get("description") as string || undefined;
 

const { data, error } = await supabase
  .from('subscription_plan')
  .insert([{ category, duration, price, discount, description }])
  .select();
  if(error) throw new Error(`Error inserting data: ${error.message}`);
  return {
    category:data[0].category,
  duration:data[0].duration,
  price: data[0].price,
  discount: data[0].discount,
  description:  data[0].description,
    };
  }
  catch (error) {
    console.error("Error in handleNewSubscriptionPlanSubmitForm:", error);
    return {
      category: undefined,
      duration: undefined,
      price: undefined,
      discount: undefined,
      description: undefined,
    };
  }

}


// eslint-disable-next-line @typescript-eslint/no-unused-vars
export async function handleSubscriptionPlanDelete(planId: string, formData: FormData) {
  try {
    const supabase = await createClient();
    console.log("planId", planId);
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { error } = await supabase
  .from('subscription_plan')
  .delete()
  .eq('plan_id', planId)
  if(error) throw new Error(`Error deleting subscription plan: ${error.message}`);
  revalidateTag(planId);
   permanentRedirect("/admin/dashboard/users"); 
  } catch (error) {
    console.error("Error deleting video:", error);
  }
}
