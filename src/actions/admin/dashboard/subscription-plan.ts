"use server";

import { createClient } from "@/utils/supabase/server";
import { revalidatePath } from "next/cache";

type PrevStateType = {
  category?: string;
  duration?: string;
  amount?: string;
  discount?: string;
  description?: string;
  status?: string;
  statusCode?: number;
  message?: string;
} | null;

export async function handleNewSubscriptionPlanSubmitForm(
  prevState: PrevStateType,
  formData: FormData
): Promise<PrevStateType> {
  try {
    const supabase = await createClient();

    const category = formData.get("category") as string | null;
    const duration = formData.get("duration") as string | null;
    const amount = formData.get("amount") as string | null;
    const discount = formData.get("discount") as string | null;
    const description = formData.get("description") as string | null;

    if (!category || !duration || !amount) {
      return {
        status: "Error",
        statusCode: 400,
        message: "Required fields are missing",
      };
    }

    const { error } = await supabase
      .from("subscription_plan")
      .insert([
        {
          subscription_category_id: category,
          duration,
          amount,
          discount,
          description,
        },
      ]);

    if (error) {
      return {
        status: "Error",
        statusCode: 400,
        message: error.message,
      };
    }

    revalidatePath("/dashboard/subscription/plans/new");
    return null; // success
  } catch (error) {
    console.error("Error in handleNewSubscriptionPlanSubmitForm:", error);

    return {
      status: "Error",
      statusCode: 400,
      message: "Something went wrong",
    };
  }
}

export async function handleSubscriptionPlanDelete(planId: string) {
  try {
    const supabase = await createClient();

    const { error } = await supabase
      .from("subscription_plan")
      .delete()
      .eq("subscription_plan_id", planId);

    if (error) {
      throw new Error(error.message);
    }

    revalidatePath("/admin/dashboard/subscription/plans");
  } catch (error) {
    console.error("Error deleting subscription plan:", error);
  }
}
