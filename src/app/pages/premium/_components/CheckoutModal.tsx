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
    currency?: string; // ISO code, e.g. 'INR' (now default to rupees)
  };
  auth: {
    userId?: string;
    email?: string;
    role: "user" | "admin";
  };
};

/* ---------------- HELPERS ---------------- */

const getPlanTier = (planName: string | null): number => {
  const name = (planName || "").toLowerCase();
  if (name === "premium") return 3;
  if (name === "basic") return 2;
  return 1; // free
};

const formatPlanName = (planName: string | null): string => {
  if (!planName) return "Free";
  return planName.charAt(0).toUpperCase() + planName.slice(1).toLowerCase();
};

/* ---------------- COMPONENT ---------------- */

export default function CheckoutModal({
  open,
  onClose,
  plan,
  auth,
}: CheckoutModalProps) {
  const [loading, setLoading] = useState(false);
  const [successType, setSuccessType] =
    useState<"none" | "payment" | "plan">("none");
  const [showWarning, setShowWarning] = useState(false);
  const [warningType, setWarningType] =
    useState<"upgrade" | "downgrade" | null>(null);
  const [pendingAction, setPendingAction] =
    useState<"payment" | "plan" | null>(null);

  const { startCheckout, updatePlan } = useCheckout();

  // helper for display
  // display the plan's native symbol; everything defaults to ₹
  const currencySymbol = "₹"; // rupee only now

  // UI should show the plan's original price; conversion occurs only when
  // we create the Razorpay order (see checkoutContext).
  const displaySymbol = currencySymbol;

  const { refresh, categoryName } = useUserSubscriptionDetails();

  const currentPlanName = formatPlanName(categoryName);
  const newPlanName = formatPlanName(plan.name);

  const currentTier = getPlanTier(categoryName);
  const newTier = getPlanTier(plan.name);

  /* ---------- CENTRALIZED PLAN CHECK ---------- */

  const evaluatePlanChange = (action: "payment" | "plan") => {
    // downgrade → block
    if (currentTier > newTier) {
      setWarningType("downgrade");
      setPendingAction(action);
      setShowWarning(true);
      return false;
    }

    // ONLY Basic → Premium should show confirmation popup
    const isBasicToPremium = currentTier === 2 && newTier === 3;

    if (isBasicToPremium) {
      setWarningType("upgrade");
      setPendingAction(action);
      setShowWarning(true);
      return false;
    }

    return true;
  };

  /* ---------- PAYMENT ---------- */

  const handlePayment = async () => {
    if (!auth.userId || !auth.email) {
      toast.error("Authentication missing. Please login again.");
      return;
    }

    if (!evaluatePlanChange("payment")) return;
    await proceedWithPayment();
  };

  const proceedWithPayment = async () => {
    if (!auth.userId || !auth.email) return;

    try {
      setLoading(true);

      // ✅ CLOSE MODAL FIRST
      onClose();

      // small delay so DOM unlocks scroll & focus
      await new Promise((r) => setTimeout(r, 150));

      const resp = await startCheckout({
        price: plan.amount,
        currency: plan.currency || "INR",
        userId: auth.userId,
        subscriptionId: plan.id,
      });

      if (!resp.success) {
        toast.error(resp.message || "Payment failed. Please try again.");
      } else {
        toast.success("Payment successful");
        await refresh().catch(console.error);
        setSuccessType("payment");
      }
    } catch (err) {
      console.error(err);
      toast.error("Payment failed. Please try again.");
    } finally {
      setLoading(false);
      setShowWarning(false);
    }
  };


  /* ---------- SWITCH PLAN ---------- */

  const handleSwitchPlan = async () => {
    if (!auth.userId) {
      toast.error("Authentication required");
      return;
    }

    if (!evaluatePlanChange("plan")) return;
    await proceedWithSwitchPlan();
  };

  const proceedWithSwitchPlan = async () => {
    if (!auth.userId) return;

    try {
      setLoading(true);

      const resp = await updatePlan(auth.userId, plan.id);

      if (!resp.success) {
        if (resp.message?.toLowerCase().includes("downgrade")) {
          setWarningType("downgrade");
          setShowWarning(true);
        } else {
          toast.error(resp.message || "Failed to change plan");
        }
      } else {
        toast.success(resp.message || "Plan changed");
        await refresh().catch(console.error);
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

  /* ---------- RESET ON CLOSE ---------- */

  useEffect(() => {
    if (!open) {
      setSuccessType("none");
      setLoading(false);
    }
  }, [open]);

  const showPlanComparison =
    currentTier !== newTier && currentPlanName !== newPlanName;

  /* ---------------- RENDER ---------------- */

  return (
    <>
      <Dialog open={open} onOpenChange={onClose}>
        <DialogContent className="bg-white font-primary max-w-md rounded-2xl shadow-xl">

          {successType === "none" ? (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold text-center">
                  {currentTier > 1 ? "Manage Subscription" : "Secure Checkout"}
                </DialogTitle>

                {showPlanComparison && (
                  <p className="text-center text-sm text-gray-600 mt-1">
                    {currentTier < newTier ? "⬆️ Upgrading" : "⬇️ Downgrading"}{" "}
                    from <span className="font-semibold">{currentPlanName}</span>{" "}
                    to <span className="font-semibold">{newPlanName}</span>
                  </p>
                )}
              </DialogHeader>

              <div className="space-y-5">

                {/* PLAN CARD */}
                <div className="relative border rounded-xl p-5 bg-gradient-to-br from-blue-50 to-white">
                  <span className="absolute top-3 right-3 text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full capitalize">
                    {plan.duration}
                  </span>

                  <h3 className="text-xl font-semibold">{plan.name}</h3>

                  <p className="text-3xl font-bold mt-2 text-[#2E67DD]">
                    {displaySymbol}{plan.amount}
                  </p>

                  <p className="text-sm text-gray-500 mt-1">
                    Billed once • No auto-renew
                  </p>

                  {currentPlanName === newPlanName && currentTier > 1 && (
                    <div className="mt-3 bg-green-100 text-green-700 text-sm px-3 py-2 rounded-lg flex items-center gap-2">
                      <CheckCircle2 size={16} />
                      This is your current plan
                    </div>
                  )}
                </div>

                {/* USER INFO */}
                <div className="border rounded-xl p-4 text-sm bg-gray-50">
                  <p className="text-gray-700 truncate">
                    <span className="font-medium">Email:</span> {auth.email}
                  </p>

                  {currentTier > 1 && (
                    <p className="text-gray-700 mt-2 pt-2 border-t border-gray-200">
                      <span className="font-medium">Current Plan:</span>{" "}
                      <span className="text-blue-600 font-semibold">
                        {currentPlanName}
                      </span>
                    </p>
                  )}
                </div>

                {/* TRUST BADGE */}
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <ShieldCheck size={18} className="text-green-600" />
                  100% secure payment • Encrypted checkout
                </div>

                {/* PAY BUTTON */}
                <button
                  onClick={handlePayment}
                  disabled={loading || currentTier === newTier}
                  className="w-full flex items-center justify-center gap-2 bg-[#2E67DD] text-white py-3 rounded-xl font-medium transition hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  <CreditCard size={18} />
                  {loading
                    ? "Processing..."
                    : currentTier === newTier
                      ? "Current Plan"
                      : newTier > currentTier
                        ? "Upgrade & Pay"
                        : "Pay Now"}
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
                  : `Your subscription has been updated to the ${newPlanName} plan.`}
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

      {/* WARNING DIALOG */}
      <AlertDialog open={showWarning} onOpenChange={setShowWarning}>
        <AlertDialogContent className="bg-white rounded-2xl max-w-md">

          <AlertDialogHeader>
            <div className="flex justify-center mb-4">
              <AlertTriangle
                className={
                  warningType === "downgrade"
                    ? "text-red-600"
                    : "text-orange-600"
                }
                size={48}
              />
            </div>

            <AlertDialogTitle className="text-center text-2xl font-bold">
              {warningType === "downgrade"
                ? "Cannot Downgrade Plan"
                : "Confirm Plan Upgrade"}
            </AlertDialogTitle>
          </AlertDialogHeader>

          <AlertDialogDescription className="text-center space-y-4">

            {warningType === "downgrade" ? (
              <>
                <p className="font-semibold text-red-600 text-lg">
                  Higher-tier plans cannot be downgraded
                </p>

                <div className="bg-red-50 p-4 rounded-lg text-left space-y-2">
                  <p>
                    You are currently on <strong>{currentPlanName}</strong> and
                    trying to switch to <strong>{newPlanName}</strong>.
                  </p>
                </div>
              </>
            ) : (
              <>
                <p className="font-semibold text-orange-600 text-lg">
                  ⚠️ Immediate Plan Replacement
                </p>

                <div className="bg-orange-50 p-4 rounded-lg text-left space-y-2">
                  <p>
                    Upgrading from <strong>{currentPlanName}</strong> to{" "}
                    <strong>{newPlanName}</strong> will replace your current plan instantly.
                  </p>

                  <p className="text-sm font-medium text-orange-800">
                    ⚠️ No compensation, carry-forward, or prorated adjustments will apply.
                  </p>

                  <p className="text-sm font-medium text-orange-800">
                    Are you sure you want to proceed?
                  </p>
                </div>
              </>
            )}

          </AlertDialogDescription>

          <div className="flex flex-col gap-3 mt-6">

            {warningType === "downgrade" ? (
              <AlertDialogCancel className="bg-gray-100 text-gray-900 hover:bg-gray-200 border-0">
                Got it
              </AlertDialogCancel>
            ) : (
              <>
                <AlertDialogAction
                  onClick={() => {
                    if (pendingAction === "payment") proceedWithPayment();
                    if (pendingAction === "plan") proceedWithSwitchPlan();
                  }}
                  className="bg-orange-600 text-white hover:bg-orange-700 py-3"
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
