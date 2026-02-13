import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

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
    const { userId, subscriptionId } = body;
    if (!userId || !subscriptionId) return NextResponse.json({ error: "Missing params" }, { status: 400 });

    // find subscriber_id from users
    const { data: userRow, error: userErr } = await supabaseAdmin
      .from("users")
      .select("subscriber_id")
      .eq("id", userId)
      .single();
    if (userErr) throw userErr;

    const subscriberId = userRow?.subscriber_id;
    if (!subscriberId) {
      // insert or upsert users_subscription_plan (use userId as subscriber if schema allows)
      const { data: insertRow, error: insertErr } = await supabaseAdmin
        .from("users_subscription_plan")
        .insert({ subscription_plan_id: subscriptionId, subscriber_id: userId })
        .select("subscriber_id")
        .single();
      if (insertErr) throw insertErr;
      // update users.subscriber_id to match
      await supabaseAdmin.from("users").update({ subscriber_id: insertRow.subscriber_id }).eq("id", userId);
      return NextResponse.json({ success: true, message: "Plan changed" });
    }

    // update existing users_subscription_plan for the subscriber
    const { data, error } = await supabaseAdmin
      .from("users_subscription_plan")
      .upsert({ subscriber_id: subscriberId, subscription_plan_id: subscriptionId }, { onConflict: "subscriber_id" })
      .select("subscriber_id");

    if (error) throw error;

    return NextResponse.json({ success: true, message: "Plan updated" });
  } catch (err: unknown) {
    console.error("change-plan error:", err);
    const message = err instanceof Error ? err.message : typeof err === "string" ? err : JSON.stringify(err);
    return NextResponse.json({ error: message || "Internal" }, { status: 500 });
  }
}
