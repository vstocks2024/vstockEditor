"use client";

import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { memo } from "react";
import { Crown } from "lucide-react";
import { useRouter } from "next/navigation";

interface PremiumAccessDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onUpgrade: () => void;
    assetType?: string;
}

const PremiumAccessDialog = memo(
    ({ open, onOpenChange, onUpgrade, assetType = "This asset" }: PremiumAccessDialogProps) => {
        const router = useRouter();
        function handleUpgrade() {
            // call parent handler if provided
            onUpgrade?.();

            // redirect to premium page
            router.push("/pages/premium");
        }
        return (
            <AlertDialog open={open} onOpenChange={onOpenChange}>
                <AlertDialogContent className="w-[90%] sm:w-full rounded-lg">
                    <AlertDialogHeader className="text-center">
                        <div className="flex justify-center mb-3">
                            <Crown className="w-12 h-12 text-amber-500" />
                        </div>
                        <AlertDialogTitle className="text-xl font-bold">
                            Premium Content
                        </AlertDialogTitle>
                        <AlertDialogDescription className="text-center text-sm pt-2">
                            {assetType} requires a premium subscription to download.
                        </AlertDialogDescription>
                    </AlertDialogHeader>

                    <div className="bg-blue-50 border border-blue-200 rounded-md p-3 my-2">
                        <p className="text-sm text-gray-700 font-medium">
                            ✨ Upgrade to Premium to unlock:
                        </p>
                        <ul className="text-xs text-gray-600 mt-2 space-y-1 ml-2">
                            <li>✓ Download all premium assets</li>
                            <li>✓ Access exclusive content</li>
                            <li>✓ Edit online & more features</li>
                        </ul>
                    </div>

                    <AlertDialogFooter className="flex gap-2 pt-2">
                        <AlertDialogCancel className="flex-1 rounded-lg">
                            Cancel
                        </AlertDialogCancel>
                        <AlertDialogAction
                            onClick={handleUpgrade}
                            className="flex-1 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white rounded-lg font-semibold"
                        >
                            Upgrade Now
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        );
    }
);

PremiumAccessDialog.displayName = "PremiumAccessDialog";

export default PremiumAccessDialog;
