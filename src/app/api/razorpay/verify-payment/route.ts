import { NextResponse } from "next/server";
import crypto from "crypto";
import { createClient } from "@supabase/supabase-js";

// Admin Supabase client
const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  {
    auth: { autoRefreshToken: false, persistSession: false },
  }
);

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, userId, subscriptionId } = body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature || !userId || !subscriptionId) {
      return NextResponse.json({ error: "Missing payment details" }, { status: 400 });
    }

    const secret = process.env.RAZORPAY_KEY_SECRET;
    if (!secret) throw new Error("RAZORPAY_KEY_SECRET not set");

    // Verify Razorpay signature
    const generatedSignature = crypto
      .createHmac("sha256", secret)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest("hex");

    if (generatedSignature !== razorpay_signature) {
      return NextResponse.json({ error: "Invalid payment signature" }, { status: 400 });
    }

    // STEP 1: Insert Pay_Receipt
    const { data: receipt, error: receiptError } = await supabaseAdmin
      .from("Pay_Receipt")
      .insert({ razorpay_order_id, razorpay_payment_id, razorpay_signature })
      .select("id")
      .single();

    if (receiptError || !receipt) {
      console.error("Receipt insert error:", receiptError);
      throw new Error("Failed to save payment receipt");
    }

    // STEP 2: Check if subscription plan exists for this user + plan
    let { data: subscriptionPlan, error: planError } = await supabaseAdmin
      .from("users_subscription_plan")
      .select("subscriber_id")
      .eq("subscription_plan_id", subscriptionId)
      .eq("subscriber_id", userId)
      .single();

    // If it doesn't exist, create a new subscription plan row
    if (planError || !subscriptionPlan) {
      const { data: newPlan, error: createError } = await supabaseAdmin
        .from("users_subscription_plan")
        .insert({
          subscription_plan_id: subscriptionId,
          subscriber_id: userId, // PK for this table
        })
        .select("subscriber_id")
        .single();

      if (createError || !newPlan) {
        console.error("Subscription plan insert error:", createError);
        throw new Error("Failed to create subscription plan");
      }

      subscriptionPlan = newPlan;
    }

    // STEP 3: Update user with Pay_Receipt + subscriber_id
    const { error: userUpdateError } = await supabaseAdmin
      .from("users")
      .update({
        Pay_Receipt: receipt.id,
        subscriber_id: subscriptionPlan.subscriber_id, // FK reference
      })
      .eq("id", userId);

    if (userUpdateError) {
      console.error("User update error:", userUpdateError);
      throw new Error("Failed to update user subscription");
    }

    return NextResponse.json({
      success: true,
      receiptId: receipt.id,
      paymentId: razorpay_payment_id,
      subscriberId: subscriptionPlan.subscriber_id,
      subscriptionPlanId: subscriptionId,
    });
  } catch (error: any) {
    console.error("Verify payment error:", error);
    return NextResponse.json({ error: error.message || "Internal Server Error" }, { status: 500 });
  }
}
