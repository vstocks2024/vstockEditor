import Razorpay from "razorpay";
import { NextResponse } from "next/server";
import crypto from "crypto";

type CreateOrderBody = {
  amount: number;
  currency?: string; // defaults to INR
  userId: string;
  subscriptionId: string;
};

type RazorpayOrder = {
  id: string;
  amount: number;
  currency: string;
};

const RAZORPAY_KEY_ID = process.env.RAZORPAY_KEY_ID;
const RAZORPAY_KEY_SECRET = process.env.RAZORPAY_KEY_SECRET;

if (!RAZORPAY_KEY_ID || !RAZORPAY_KEY_SECRET) {
  throw new Error("Razorpay environment variables are missing");
}

const razorpay = new Razorpay({
  key_id: RAZORPAY_KEY_ID,
  key_secret: RAZORPAY_KEY_SECRET,
});

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as CreateOrderBody;
    const { amount, currency = "INR", userId, subscriptionId } = body;

    if (!amount || !userId || !subscriptionId) {
      return NextResponse.json(
        { error: "Invalid or missing fields" },
        { status: 400 }
      );
    }

    // Short receipt (<= 40 chars)
    const receipt = `rcpt_${Date.now()}_${crypto
      .randomBytes(4)
      .toString("hex")}`;

    // 👇 Explicitly type the response
    const order = (await razorpay.orders.create({
      amount,
      currency,
      receipt,
      payment_capture: true, // ✅ boolean, not 1
    })) as RazorpayOrder;

    return NextResponse.json({
      id: order.id,
      amount: order.amount,
      currency: order.currency,
    });
  } catch (error: unknown) {
    console.error("Create order error:", error);

    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Failed to create Razorpay order",
      },
      { status: 500 }
    );
  }
}
