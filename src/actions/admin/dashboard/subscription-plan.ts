"use server";
import { createClient } from "@/utils/supabase/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { permanentRedirect } from "next/navigation";

type prevStateType = {
  category: string | undefined,
  duration: string | undefined,
  price: string | undefined,
  discount: string | undefined,
  description: string | undefined,
    status: string |undefined,
  statusCode: number | undefined,
  message: string | undefined
}  | null ;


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
  if(error){
  return {
    category:undefined,
  duration:undefined,
  price:undefined, 
  discount: undefined,
  description:  undefined,
    status: "OK",
  statusCode: 400,
  message: error.message
    };
  }
  revalidatePath("/dashboard/subscription-plan/new");
  return null;
}
  catch (error) {
    console.error("Error in handleNewSubscriptionPlanSubmitForm:", error);
    return {
      category: undefined,
      duration: undefined,
      price: undefined,
      discount: undefined,
      description: undefined,
          status: "OK",
  statusCode: 400,
  message: `${error}`
    }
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
