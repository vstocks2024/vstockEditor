"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import PaymentSuccess from "../components/PaymentSuccess";

/* =======================
   Razorpay Type Definitions
======================= */

interface RazorpayResponse {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}

interface RazorpayOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  order_id: string;
  handler: (response: RazorpayResponse) => void;
  prefill?: { name?: string };
  theme?: { color?: string };
}

interface RazorpayInstance {
  open(): void;
}

interface RazorpayConstructor {
  new (options: RazorpayOptions): RazorpayInstance;
}

declare global {
  interface Window {
    Razorpay?: RazorpayConstructor;
  }
}

/* =======================
   Helper Functions
======================= */

const getUserCurrency = async (): Promise<string> => {
  try {
    const res = await fetch('https://ipapi.co/json/');
    const data = await res.json();
    return data.currency || 'INR';
  } catch (error) {
    console.error('Failed to fetch user currency:', error);
    return 'INR'; // fallback
  }
};

const getExchangeRate = async (from: string, to: string): Promise<number> => {
  try {
    const res = await fetch(`https://api.exchangerate-api.com/v4/latest/${from}`);
    const data = await res.json();
    return data.rates[to] || 1;
  } catch (error) {
    console.error('Failed to fetch exchange rate:', error);
    return 1;
  }
};

/* =======================
   Context Types
======================= */

type CheckoutParams = {
  price: number;            // amount in chosen currency (e.g. rupees)
  currency?: string;        // ISO currency code, default will be "INR"
  userId: string;
  subscriptionId: string;
  changePlan?: boolean;
};

type CheckoutResult = {
  success: boolean;
  message?: string;
};

type CheckoutContextType = {
  startCheckout: (params: CheckoutParams) => Promise<CheckoutResult>;
  updatePlan: (
    userId: string,
    subscriptionId: string
  ) => Promise<CheckoutResult>;
};

const CheckoutContext = createContext<CheckoutContextType | null>(null);

/* =======================
   Provider
======================= */

export const CheckoutProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [showSuccess, setShowSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string>();

  /* =======================
     Start Checkout
  ======================= */

  const startCheckout = async ({
    price,
    currency = "INR",
    userId,
    subscriptionId,
    changePlan = false,
  }: CheckoutParams): Promise<CheckoutResult> => {
    try {
      if (changePlan) {
        return await updatePlan(userId, subscriptionId);
      }

      // Detect user's currency based on location
      const userCurrency = await getUserCurrency();

      // Convert price from INR to user's currency if different
      let orderCurrency = userCurrency;
      let orderAmount = price;

      if (userCurrency !== 'INR') {
        const rate = await getExchangeRate('INR', userCurrency);
        orderAmount = price * rate;
      }

      // amount must be sent in the smallest currency unit (paise for INR, cents for USD, etc.)
      const amountInSmallest = Math.round(orderAmount * 100);

      // 1️⃣ Create Order
      const res = await fetch("/api/razorpay/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: amountInSmallest, currency: orderCurrency, userId, subscriptionId }),
      });

      if (!res.ok) {
        const errorText = await res.text();
        console.error("Create order failed:", errorText);
        return { success: false, message: "Failed to create order" };
      }

      const order: { id: string; amount: number; currency?: string } = await res.json();

      if (!order?.id) {
        return { success: false, message: "Invalid order response" };
      }

      if (!window.Razorpay) {
        return { success: false, message: "Payment SDK missing" };
      }

      // 2️⃣ Open Razorpay
      return await new Promise<CheckoutResult>((resolve) => {
        const options: RazorpayOptions = {
          key: process.env.NEXT_PUBLIC_RAZORPAY_KEY as string,
          amount: order.amount,
          currency: orderCurrency,
          name: "Vstock",
          description: `Payment for ${orderAmount.toFixed(2)} ${orderCurrency}`,
          order_id: order.id,
          handler: async (response: RazorpayResponse) => {
            try {
              const verifyRes = await fetch(
                "/api/razorpay/verify-payment",
                {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({
                    razorpay_order_id: response.razorpay_order_id,
                    razorpay_payment_id: response.razorpay_payment_id,
                    razorpay_signature: response.razorpay_signature,
                    userId,
                    subscriptionId,
                  }),
                }
              );

              if (!verifyRes.ok) {
                const text = await verifyRes.text();
                console.error("Verify payment failed:", text);
                resolve({
                  success: false,
                  message: "Payment verification failed",
                });
                return;
              }

              // Show success UI
              setSuccessMessage("Your payment was successful.");
              setShowSuccess(true);

              setTimeout(() => {
                window.location.reload();
              }, 3000);

              resolve({ success: true });
            } catch (err) {
              console.error("Payment handler error:", err);

              if (err instanceof Error) {
                resolve({ success: false, message: err.message });
              } else {
                resolve({
                  success: false,
                  message: "Payment processing error",
                });
              }
            }
          },
          prefill: { name: "User" },
          theme: { color: "#6366f1" },
        };

        try {
          const razorpay = new window.Razorpay!(options);
          razorpay.open();
        } catch (err) {
          console.error("Failed to open Razorpay checkout:", err);

          if (err instanceof Error) {
            resolve({ success: false, message: err.message });
          } else {
            resolve({
              success: false,
              message: "Failed to open checkout",
            });
          }
        }
      });
    } catch (err) {
      console.error("startCheckout error:", err);

      if (err instanceof Error) {
        return { success: false, message: err.message };
      }

      return { success: false, message: "Unknown error" };
    }
  };

  /* =======================
     Update Plan (No Payment)
  ======================= */

  const updatePlan = async (
    userId: string,
    subscriptionId: string
  ): Promise<CheckoutResult> => {
    try {
      const res = await fetch("/api/subscription/change-plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, subscriptionId }),
      });

      if (!res.ok) {
        const txt = await res.text();
        console.error("change-plan failed:", txt);
        return { success: false, message: "Failed to change plan" };
      }

      const body: { message?: string } = await res.json();

      return { success: true, message: body.message };
    } catch (err) {
      console.error("updatePlan error:", err);

      if (err instanceof Error) {
        return { success: false, message: err.message };
      }

      return { success: false, message: "Unknown error" };
    }
  };


  // hide any success overlay when the user navigates to a different route
  const pathname = usePathname();
  useEffect(() => {
    if (showSuccess) {
      setShowSuccess(false);
      setSuccessMessage(undefined);
    }
  }, [pathname]);

  return (
    <CheckoutContext.Provider value={{ startCheckout, updatePlan }}>
      {children}
      {showSuccess && <PaymentSuccess message={successMessage} />}
    </CheckoutContext.Provider>
  );
};

/* =======================
   Hook
======================= */

export const useCheckout = () => {
  const context = useContext(CheckoutContext);

  if (!context) {
    throw new Error("useCheckout must be used within CheckoutProvider");
  }

  return context;
};
