"use client";

import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  ShieldCheck,
  CreditCard,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";
import { useCheckout } from "@/context/checkoutContext";
import { toast } from "react-toastify";
import useUserSubscriptionDetails from "@/context/useUserSubscriptionDetails";

type CheckoutModalProps = {
  open: boolean;
  onClose: () => void;
  plan: {
    id: string;
    name: string;
    duration: string;
    amount: number;
    currency?: string;
  };
  auth: {
    userId?: string;
    email?: string;
    role: "user" | "admin";
  };
};

export default function CheckoutModal({
  open,
  onClose,
  plan,
  auth,
}: CheckoutModalProps) {
  const [loading, setLoading] = useState(false);
  const [successType, setSuccessType] =
    useState<"none" | "payment">("none");

  const { startCheckout } = useCheckout();
  const { refresh } = useUserSubscriptionDetails();

  useEffect(() => {
    if (!open) {
      setSuccessType("none");
      setLoading(false);
    }
  }, [open]);

  const handlePayment = async () => {
    if (!auth.userId || !auth.email) {
      toast.error("Authentication missing.");
      return;
    }

    try {
      setLoading(true);
      onClose();
      await new Promise((r) => setTimeout(r, 150));

      const resp = await startCheckout({
        price: plan.amount,
        currency: "INR",
        userId: auth.userId,
        subscriptionId: plan.id,
      });

      if (!resp.success) {
        toast.error(resp.message || "Payment failed.");
      } else {
        toast.success("Payment successful");
        await refresh();
        setSuccessType("payment");
      }
    } catch (err) {
      toast.error("Payment failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="bg-white max-w-md sm:max-w-lg rounded-3xl shadow-2xl p-6 sm:p-8 space-y-6">
        {successType === "none" ? (
          <>
            <DialogHeader>
              <DialogTitle className="text-2xl sm:text-3xl font-bold text-center text-gray-900">
                Secure Checkout
              </DialogTitle>
            </DialogHeader>

            <div className="rounded-2xl p-4 sm:p-6 border bg-gradient-to-br from-blue-50 to-white shadow-sm">
              <div className="flex justify-between items-start flex-col sm:flex-row gap-4">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-900">{plan.name}</h3>
                  <p className="text-sm text-gray-600 capitalize mt-1">
                    {plan.duration}
                  </p>
                </div>

                <span className="text-3xl sm:text-4xl font-extrabold text-blue-600 whitespace-nowrap">
                  ₹{plan.amount}
                </span>
              </div>

              <div className="mt-4 text-xs sm:text-sm text-gray-600 font-medium">
                Billed once • No auto-renew
              </div>
            </div>

            <div className="rounded-xl p-4 text-sm bg-gray-50 space-y-2 border border-gray-200">
              <p className="text-gray-700 break-all">
                <span className="font-semibold">Email:</span> {auth.email}
              </p>
            </div>

            <div className="flex items-center gap-2 text-sm text-gray-600">
              <ShieldCheck size={18} className="text-green-600 flex-shrink-0" />
              <span>100% secure payment • Encrypted checkout</span>
            </div>

            <button
              onClick={handlePayment}
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white py-3 sm:py-4 rounded-xl font-semibold shadow-md hover:shadow-lg hover:bg-blue-700 transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed text-base sm:text-lg"
            >
              <CreditCard size={18} />
              {loading ? "Processing..." : "Pay Now"}
            </button>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center space-y-4 py-6 text-center">
            <CheckCircle2 className="text-emerald-600" size={56} />
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
              Subscription Activated!
            </h2>
            <p className="text-sm sm:text-base text-gray-600 max-w-xs">
              Your payment was successful and your subscription is now active.
            </p>
            <button
              onClick={onClose}
              className="mt-2 rounded-full bg-blue-600 hover:bg-blue-700 px-6 py-2.5 text-sm sm:text-base font-medium text-white transition-all duration-200"
            >
              Continue
            </button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}