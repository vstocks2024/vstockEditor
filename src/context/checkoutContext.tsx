"use client";
import React, { createContext, useContext, useState } from "react";
import PaymentSuccess from "../components/PaymentSuccess";

type CheckoutParams = {
  price: number; // INR
  userId: string;
  subscriptionId: string;
  changePlan?: boolean;
};

type CheckoutContextType = {
  startCheckout: (params: CheckoutParams) => Promise<{ success: boolean; message?: string }>;
  updatePlan: (userId: string, subscriptionId: string) => Promise<{ success: boolean; message?: string }>;
};

const CheckoutContext = createContext<CheckoutContextType | null>(null);

export const CheckoutProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [showSuccess, setShowSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | undefined>(undefined);
  const startCheckout = async ({ price, userId, subscriptionId, changePlan = false }: CheckoutParams) => {
    try {
      // If client requested a simple plan update (downgrade) without payment
      if (changePlan) {
        const resp = await updatePlan(userId, subscriptionId);
        return resp;
      }

      // 1️⃣ CREATE ORDER
      const res = await fetch("/api/razorpay/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: price * 100, userId, subscriptionId }),
      });

      if (!res.ok) {
        const errorText = await res.text();
        console.error("Create order failed:", errorText);
        return { success: false, message: "Failed to create order" };
      }

      const order = await res.json();
      if (!order?.id) return { success: false, message: "Invalid order response" };

      if (!(window as any).Razorpay) return { success: false, message: "Payment SDK missing" };

      // open checkout and return a promise that resolves/rejects based on verification
      return await new Promise<{ success: boolean; message?: string }>((resolve) => {
        const options = {
          key: process.env.NEXT_PUBLIC_RAZORPAY_KEY!,
          amount: order.amount,
          currency: "INR",
          name: "Your App Name",
          description: "Subscription Payment",
          order_id: order.id,
          handler: async (response: any) => {
            try {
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
                resolve({ success: false, message: "Payment verification failed" });
                return;
              }

              // show success UI, then reload
              try {
                setSuccessMessage("Your payment was successful.");
                setShowSuccess(true);
                // reload after a short delay to let user see the message
                setTimeout(() => {
                  window.location.reload();
                }, 3000);
              } catch (e) {
                console.error("UI show error:", e);
              }

              resolve({ success: true });
            } catch (err) {
              console.error("Payment handler error:", err);
              resolve({ success: false, message: "Payment processing error" });
            }
          },
          prefill: { name: "User" },
          theme: { color: "#6366f1" },
        };

        try {
          const razorpay = new (window as any).Razorpay(options);
          razorpay.open();
        } catch (err) {
          console.error("Failed to open Razorpay checkout:", err);
          resolve({ success: false, message: "Failed to open checkout" });
        }
      });
    } catch (err) {
      console.error("startCheckout error:", err);
      return { success: false, message: (err as any)?.message ?? "Unknown error" };
    }
  };

  const updatePlan = async (userId: string, subscriptionId: string) => {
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
      const body = await res.json();
      return { success: true, message: body.message };
    } catch (err) {
      console.error("updatePlan error:", err);
      return { success: false, message: (err as any)?.message ?? "Unknown error" };
    }
  };

  return (
    <CheckoutContext.Provider value={{ startCheckout, updatePlan }}>
      {children}
      {showSuccess && <PaymentSuccess message={successMessage} />}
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
