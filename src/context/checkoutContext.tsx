"use client";
import React, { createContext, useContext } from "react";

type CheckoutParams = {
  price: number; // INR
  userId: string;
  subscriptionId: string;
};

type CheckoutContextType = {
  startCheckout: (params: CheckoutParams) => Promise<void>;
};

const CheckoutContext = createContext<CheckoutContextType | null>(null);

export const CheckoutProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const startCheckout = async ({
    price,
    userId,
    subscriptionId,
  }: CheckoutParams) => {
    // 1️⃣ CREATE ORDER
    const res = await fetch("/api/razorpay/create-order", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        amount: price * 100, // paise
        userId,
        subscriptionId,
      }),
    });

    // 🔴 CRITICAL FIX
    if (!res.ok) {
      const errorText = await res.text();
      console.error("Create order failed:", errorText);
      throw new Error("Failed to create Razorpay order");
    }

    const order = await res.json();

    if (!order?.id) {
      throw new Error("Invalid order response");
    }

    // 2️⃣ CHECK RAZORPAY SDK
    if (!(window as any).Razorpay) {
      throw new Error("Razorpay SDK not loaded");
    }

    // 3️⃣ OPEN CHECKOUT
    const options = {
      key: process.env.NEXT_PUBLIC_RAZORPAY_KEY!,
      amount: order.amount,
      currency: "INR",
      name: "Your App Name",
      description: "Subscription Payment",
      order_id: order.id,

      handler: async (response: any) => {
        const verifyRes = await fetch("/api/razorpay/verify-payment", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            razorpay_order_id: response.razorpay_order_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature,
            userId,
            subscriptionId,
          }),
        });

        if (!verifyRes.ok) {
          const text = await verifyRes.text();
          console.error("Verify payment failed:", text);
          throw new Error("Payment verification failed");
        }
      },

      prefill: {
        name: "User",
      },

      theme: {
        color: "#6366f1",
      },
    };

    const razorpay = new (window as any).Razorpay(options);
    razorpay.open();
  };

  return (
    <CheckoutContext.Provider value={{ startCheckout }}>
      {children}
    </CheckoutContext.Provider>
  );
};

export const useCheckout = () => {
  const context = useContext(CheckoutContext);
  if (!context) {
    throw new Error("useCheckout must be used within CheckoutProvider");
  }
  return context;
};
