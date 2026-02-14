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
import { ShieldCheck, CreditCard, CheckCircle2, AlertTriangle } from "lucide-react";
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
  };
  auth: {
    userId?: string;
    email?: string;
    role: "user" | "admin";
  };
};

// Helper function to get plan tier ranking (higher = more premium)
const getPlanTier = (planName: string | null): number => {
  const name = (planName || "").toLowerCase();
  if (name === "premium") return 3;
  if (name === "basic") return 2;
  return 1; // free
};

export default function CheckoutModal({
  open,
  onClose,
  plan,
  auth,
}: CheckoutModalProps) {
  const [loading, setLoading] = useState(false);
  const [successType, setSuccessType] = useState<"none" | "payment" | "plan">(
    "none",
  );
  const [showWarning, setShowWarning] = useState(false);
  const [warningType, setWarningType] = useState<"upgrade" | "downgrade" | null>(null);
  const [pendingAction, setPendingAction] = useState<"payment" | "plan" | null>(null);

  const { startCheckout, updatePlan } = useCheckout();
  const { refresh, categoryName } = useUserSubscriptionDetails();

  const handlePayment = async () => {
    if (!auth.userId || !auth.email) {
      toast.error("Authentication missing. Please login again.");
      return;
    }

    const currentTier = getPlanTier(categoryName);
    const newTier = getPlanTier(plan.name);

    // Check if user is trying to downgrade
    if (currentTier > newTier) {
      setWarningType("downgrade");
      setPendingAction("payment");
      setShowWarning(true);
      return;
    }

    // Check if user is trying to upgrade from basic to premium
    if (currentTier === 2 && newTier === 3) {
      setWarningType("upgrade");
      setPendingAction("payment");
      setShowWarning(true);
      return;
    }

    await proceedWithPayment();
  };

  const proceedWithPayment = async () => {
    if (!auth.userId || !auth.email) {
      toast.error("Authentication missing. Please login again.");
      return;
    }

    try {
      setLoading(true);

      const resp = await startCheckout({
        price: plan.amount,
        userId: auth.userId,
        subscriptionId: plan.id,
      });

      if (!resp.success) {
        toast.error(resp.message || "Payment failed. Please try again.");
      } else {
        toast.success("Payment successful");
        try {
          await refresh();
        } catch (e) {
          console.error("Failed to refresh subscription details:", e);
        }
        setSuccessType("payment");
      }
    } catch (error) {
      console.error("Payment failed:", error);
      toast.error("Payment failed. Please try again.");
    } finally {
      setLoading(false);
      setShowWarning(false);
    }
  };

  const handleSwitchPlan = async () => {
    if (!auth.userId) {
      toast.error("Authentication required");
      return;
    }

    const currentTier = getPlanTier(categoryName);
    const newTier = getPlanTier(plan.name);

    // Check if user is trying to downgrade
    if (currentTier > newTier) {
      setWarningType("downgrade");
      setPendingAction("plan");
      setShowWarning(true);
      return;
    }

    // Check if user is trying to upgrade from basic to premium
    if (currentTier === 2 && newTier === 3) {
      setWarningType("upgrade");
      setPendingAction("plan");
      setShowWarning(true);
      return;
    }

    await proceedWithSwitchPlan();
  };

  const proceedWithSwitchPlan = async () => {
    if (!auth.userId) {
      toast.error("Authentication required");
      return;
    }
    try {
      setLoading(true);
      const resp = await updatePlan(auth.userId, plan.id);
      if (!resp.success) {
        // Check if it's a downgrade prevention error
        if (resp.message?.includes("Cannot downgrade") || resp.message?.includes("premium plan cannot be downgraded")) {
          setWarningType("downgrade");
          setPendingAction(null);
          setShowWarning(true);
        } else {
          toast.error(resp.message || "Failed to change plan");
        }
      } else {
        toast.success(resp.message || "Plan changed");
        try {
          await refresh();
        } catch (e) {
          console.error("Failed to refresh subscription details:", e);
        }
        setSuccessType("plan");
      }
    } catch (err) {
      console.error(err);
      toast.error("Failed to change plan");
    } finally {
      setLoading(false);
      setShowWarning(false);
    }
  };
  useEffect(() => {
    if (!open) {
      setSuccessType("none");
      setLoading(false);
    }
  }, [open]);

  return (
    <>
      <Dialog open={open} onOpenChange={onClose}>
        <DialogContent className="bg-white font-primary max-w-md rounded-2xl shadow-xl">
          {successType === "none" ? (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold text-center">
                  Secure Checkout
                </DialogTitle>
              </DialogHeader>

              <div className="space-y-5">
                {/* PLAN CARD */}
                <div className="relative border rounded-xl p-5 bg-gradient-to-br from-blue-50 to-white">
                  <span className="absolute top-3 right-3 text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full capitalize">
                    {plan.duration}
                  </span>

                  <h3 className="text-xl font-semibold">{plan.name}</h3>
                  <p className="text-3xl font-bold mt-2 text-[#2E67DD]">
                    ₹{plan.amount}
                  </p>
                  <p className="text-sm text-gray-500 mt-1">
                    Billed once • No auto-renew
                  </p>
                </div>

                {/* USER INFO */}
                <div className="border rounded-xl p-4 text-sm bg-gray-50">
                  <p className="text-gray-700 truncate">
                    <span className="font-medium">Email:</span> {auth.email}
                  </p>
                  <p className="text-gray-700 capitalize">
                    <span className="font-medium">Role:</span> {auth.role}
                  </p>
                </div>

                {/* TRUST BADGE */}
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <ShieldCheck size={18} className="text-green-600" />
                  100% secure payment • Encrypted checkout
                </div>

                {/* PAY BUTTON */}
                <button
                  onClick={handlePayment}
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2 bg-[#2E67DD] text-white py-3 rounded-xl font-medium transition hover:opacity-90 disabled:opacity-60"
                >
                  <CreditCard size={18} />
                  {loading ? "Processing..." : "Pay Now"}
                </button>

                {/* SWITCH (server-side) BUTTON - useful for downgrades or admin updates */}
                <button
                  onClick={handleSwitchPlan}
                  disabled={loading}
                  className="w-full mt-2 flex items-center justify-center gap-2 bg-gray-100 text-gray-800 py-2 rounded-xl font-medium transition hover:opacity-90 disabled:opacity-60"
                >
                  {loading ? "Processing..." : "Switch Plan"}
                </button>
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center space-y-4 py-4 text-center">
              <CheckCircle2 className="text-emerald-600" size={56} />
              <h2 className="text-2xl font-bold text-gray-900">
                {successType === "payment"
                  ? "Subscription activated!"
                  : "Plan updated successfully!"}
              </h2>
              <p className="text-sm text-gray-600 max-w-xs">
                {successType === "payment"
                  ? "Your payment was successful and your subscription is now active."
                  : "Your subscription plan has been upgraded. Enjoy your new benefits."}
              </p>
              <button
                onClick={onClose}
                className="mt-2 inline-flex items-center justify-center rounded-full bg-[#2E67DD] px-6 py-2.5 text-sm font-medium text-white hover:opacity-90 transition"
              >
                Continue
              </button>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* ⚠️ WARNING DIALOG */}
      <AlertDialog open={showWarning} onOpenChange={setShowWarning}>
        <AlertDialogContent className="bg-white rounded-2xl">
          <AlertDialogHeader>
            <div className="flex justify-center mb-4">
              {warningType === "downgrade" ? (
                <AlertTriangle className="text-red-600" size={48} />
              ) : (
                <AlertTriangle className="text-orange-600" size={48} />
              )}
            </div>
            <AlertDialogTitle className="text-center text-2xl font-bold">
              {warningType === "downgrade"
                ? "Cannot Downgrade Plan"
                : "Plan Upgrade Warning"}
            </AlertDialogTitle>
          </AlertDialogHeader>

          <AlertDialogDescription className="text-center text-base space-y-3">
            {warningType === "downgrade" ? (
              <>
                <p className="font-semibold text-red-600">
                  Your current premium plan cannot be downgraded to a lower tier.
                </p>
                <p>
                  You are currently on a <strong>Premium</strong> plan. To switch, you must
                  maintain your current tier or choose an equivalent plan.
                </p>
                <p className="text-sm text-gray-600">
                  If you want to cancel, please contact our support team.
                </p>
              </>
            ) : (
              <>
                <p className="font-semibold text-orange-600">
                  ⚠️ Your current plan will be destroyed!
                </p>
                <p>
                  You are upgrading from <strong>Basic</strong> to <strong>Premium</strong> plan.
                  This action will replace your current plan immediately.
                </p>
                <p className="text-sm text-gray-600">
                  Please ensure you want to proceed with this upgrade.
                </p>
              </>
            )}
          </AlertDialogDescription>

          <div className="flex flex-col gap-3 mt-6">
            {warningType === "downgrade" ? (
              <AlertDialogCancel className="bg-gray-100 text-gray-900 hover:bg-gray-200 border-0">
                Understood
              </AlertDialogCancel>
            ) : (
              <>
                <AlertDialogAction
                  onClick={() => {
                    if (pendingAction === "payment") {
                      proceedWithPayment();
                    } else if (pendingAction === "plan") {
                      proceedWithSwitchPlan();
                    }
                  }}
                  className="bg-orange-600 text-white hover:bg-orange-700"
                >
                  Yes, Upgrade Now
                </AlertDialogAction>
                <AlertDialogCancel className="bg-gray-100 text-gray-900 hover:bg-gray-200 border-0">
                  Cancel
                </AlertDialogCancel>
              </>
            )}
          </div>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
