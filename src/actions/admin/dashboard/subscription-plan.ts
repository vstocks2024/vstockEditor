"use server";
import { createClient } from "@/utils/supabase/server";
import { revalidatePath } from "next/cache";


type prevStateType = {
  category: string | undefined;
  duration: string | undefined;
  amount: string | undefined;
  discount: string | undefined;
  description: string | undefined;
  status: string | undefined;
  statusCode: number | undefined;
  message: string | undefined;
} | null;

export async function handleNewSubscriptionPlanSubmitForm(
  prevState: prevStateType,
  formData: FormData
): Promise<prevStateType> {
  try {
    const supabase = await createClient();
    const category = (formData.get("category") as string) || undefined;
    const duration = (formData.get("duration") as string) || undefined;
    const amount = (formData.get("amount") as string) || undefined;
    const discount = (formData.get("discount") as string) || undefined;
    const description = (formData.get("description") as string) || undefined;
    const { data, error } = await supabase
      .from("subscription_plan")
      .insert([
        {
          subscription_category_id: category,
          duration,
          amount,
          discount,
          description,
        },
      ])
      .select();
    if (error) {
      return {
        category: undefined,
        duration: undefined,
        amount: undefined,
        discount: undefined,
        description: undefined,
        status: "Error",
        statusCode: 400,
        message: error.message,
      };
    } else {
      revalidatePath("/dashboard/subscription/plans/new");
      return null;
    }
  } catch (error) {
    console.error("Error in handleNewSubscriptionPlanSubmitForm:", error);
    return {
      category: undefined,
      duration: undefined,
      amount: undefined,
      discount: undefined,
      description: undefined,
      status: "Error",
      statusCode: 400,
      message: `${error}`,
    };
  }
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export async function handleSubscriptionPlanDelete(
  planId: string,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  formData: FormData
) {
  try {
    const supabase = await createClient();
    console.log("planId", planId);
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { error } = await supabase
      .from("subscription_plan")
      .delete()
      .eq("subscription_plan_id", planId);
    if (error)
      throw new Error(`Error deleting subscription plan: ${error.message}`);
  revalidatePath("/admin/dashboard/subscription/plans");
  } catch (error) {
    console.error("Error deleting video:", error);
  }
}
