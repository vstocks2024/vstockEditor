import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY! // server key (IMPORTANT)
);

const FREE_SUBSCRIBER_ID = "3ba232a0-f1d0-46c2-bf9c-7f05a4e56f78";

export async function POST(req: Request) {
  try {

    const { userId } = await req.json();

    if (!userId) {
      return NextResponse.json({ success:false, message:"Missing userId" }, { status:400 });
    }

    /* 1️⃣ GET USER */

    const { data:userRow, error:userError } = await supabase
      .from("users")
      .select("subscriber_id")
      .eq("id", userId)
      .single();

    if (userError) throw userError;

    if (!userRow?.subscriber_id || userRow.subscriber_id === FREE_SUBSCRIBER_ID) {
      return NextResponse.json({ success:true, expired:false });
    }

    /* 2️⃣ GET USER PLAN */

    const { data:uspRow, error:uspError } = await supabase
      .from("users_subscription_plan")
      .select("subscription_plan_id, created_at")
      .eq("subscriber_id", userRow.subscriber_id)
      .single();

    if (uspError) throw uspError;

    if (!uspRow) return NextResponse.json({ success:true, expired:false });

    /* 3️⃣ GET PLAN DURATION */

    const { data:planRow, error:planError } = await supabase
      .from("subscription_plan")
      .select("duration")
      .eq("subscription_plan_id", uspRow.subscription_plan_id)
      .single();

    if (planError) throw planError;

    const duration = (planRow?.duration ?? "monthly").toLowerCase();

    /* 4️⃣ CALCULATE EXPIRY */

    const start = new Date(uspRow.created_at);
    const expiry = new Date(start);

    if (duration === "yearly") expiry.setDate(expiry.getDate()+365);
    else expiry.setDate(expiry.getDate()+30);

    const today = new Date();

    /* 5️⃣ IF EXPIRED → DOWNGRADE */

    if (today >= expiry) {

      await supabase
        .from("users")
        .update({ subscriber_id: FREE_SUBSCRIBER_ID })
        .eq("id", userId);

      return NextResponse.json({ success:true, expired:true });
    }

    return NextResponse.json({ success:true, expired:false });

  } catch(err:any) {

    console.error("expiry check error", err);

    return NextResponse.json({
      success:false,
      message:"Server error"
    }, { status:500 });
  }
}
