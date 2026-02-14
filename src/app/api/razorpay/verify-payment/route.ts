import { NextResponse } from "next/server";
import crypto from "crypto";
import { createClient } from "@supabase/supabase-js";

// Admin Supabase client (no cookies, service role)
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

    // Validate input
    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature || !userId || !subscriptionId) {
      return NextResponse.json({ error: "Missing payment details" }, { status: 400 });
    }

    // Verify Razorpay signature
    const secret = process.env.RAZORPAY_KEY_SECRET;
    if (!secret) throw new Error("RAZORPAY_KEY_SECRET not set");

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
      .insert({ razorpay_order_id, razorpay_payment_id, razorpay_signature, User_id: userId, })
      .select("id")
      .single();

    if (receiptError || !receipt) {
      console.error("Receipt insert error:", receiptError);
      throw new Error("Failed to save payment receipt");
    }

    // STEP 2: Upsert subscription plan for user
    const { data: subscriptionPlan, error: planError } = await supabaseAdmin
      .from("users_subscription_plan")
      .upsert(
        {
          subscriber_id: userId,           // PK
          subscription_plan_id: subscriptionId,
        },
        { onConflict: "subscriber_id" }     // ensures update if PK exists
      )
      .select("subscriber_id")
      .single();

    if (planError || !subscriptionPlan) {
      console.error("Subscription plan upsert error:", planError);
      throw new Error("Failed to create/update subscription plan");
    }

    // STEP 3: Update user with Pay_Receipt + subscriber_id
    const { error: userUpdateError } = await supabaseAdmin
      .from("users")
      .update({
        Pay_Receipt: receipt.id,
        subscriber_id: subscriptionPlan.subscriber_id,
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
  } catch (error: unknown) {
    console.error("Verify payment error:", error);
    const message = error instanceof Error ? error.message : typeof error === "string" ? error : JSON.stringify(error);
    return NextResponse.json({ error: message || "Internal Server Error" }, { status: 500 });
  }
}
