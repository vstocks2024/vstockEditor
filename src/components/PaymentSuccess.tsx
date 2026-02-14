"use client";
import React, { useEffect, useState } from "react";

export default function PaymentSuccess({ message, transactionId }: { message?: string; transactionId?: string }) {
    const [progress, setProgress] = useState(0);
    const [txId, setTxId] = useState<string | null>(transactionId ?? null);

    useEffect(() => {
        const timer = setInterval(() => {
            setProgress(prev => {
                if (prev >= 100) {
                    clearInterval(timer);
                    return 100;
                }
                return prev + 2; // Increases by 2% every 50ms (3 seconds total)
            });
        }, 50);

        return () => clearInterval(timer);
    }, []);

    useEffect(() => {
        if (txId) return; // already provided via prop
        try {
            // try to read common payment query params from the URL
            const params = new URLSearchParams(window.location.search);
            const possible = params.get("transactionId") || params.get("razorpay_payment_id") || params.get("paymentId") || params.get("txn");
            if (possible) setTxId(possible);
        } catch (e) {
            // ignore in non-browser environments
        }
    }, [txId]);

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
            <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl p-8 max-w-md w-full mx-4 text-center transform transition-all duration-300 scale-100 hover:scale-105">
                {/* Success Icon with Animation */}
                <div className="relative mb-6">
                    <div className="w-24 h-24 mx-auto bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center animate-pulse">
                        <div className="text-6xl animate-bounce">🎉</div>
                    </div>
                    <div className="absolute -top-1 -right-1 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white font-bold animate-ping">
                        ✓
                    </div>
                </div>

                {/* Success Message */}
                <h2 className="text-3xl font-bold mb-3 bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
                    Payment Successful!
                </h2>

                {/* Custom or Default Message */}
                <div className="mb-6 p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
                    <p className="text-gray-700 dark:text-gray-300">
                        {message ?? "Thank you for your purchase! Your transaction has been completed successfully."}
                    </p>
                </div>

                {/* Transaction Details Placeholder (Optional) */}
                <div className="mb-6 text-left bg-blue-50 dark:bg-blue-900/20 p-4 rounded-xl border border-blue-200 dark:border-blue-800">
                    <div className="flex items-center gap-2 text-blue-700 dark:text-blue-300 mb-2">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span className="font-medium">Transaction Summary</span>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                        Transaction ID: <span className="font-mono text-xs bg-white dark:bg-gray-700 px-2 py-1 rounded">{txId ?? "(not available)"}</span>
                    </p>
                </div>

                {/* Auto-reload Progress Bar */}
                <div className="space-y-3">
                    <div className="flex justify-between items-center text-sm text-gray-600 dark:text-gray-400">
                        <span>Redirecting...</span>
                        <span className="font-medium">{progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5 overflow-hidden">
                        <div
                            className="bg-gradient-to-r from-green-500 to-blue-500 h-full rounded-full transition-all duration-300 ease-out"
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                        You will be automatically redirected in {Math.ceil((100 - progress) / 33.33)} seconds
                    </p>
                </div>

                {/* Manual Redirect Button */}
                <button
                    onClick={() => window.location.reload()}
                    className="mt-6 w-full px-6 py-3 bg-gradient-to-r from-green-600 to-blue-600 text-white font-medium rounded-xl hover:from-green-700 hover:to-blue-700 transform transition-all duration-200 hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900"
                >
                    Continue Now
                </button>
            </div>

            {/* Optional: Background Pattern */}
            <div className="absolute inset-0 -z-10 opacity-10 pointer-events-none">
                <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <pattern id="pattern" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                            <circle cx="20" cy="20" r="2" fill="currentColor" className="text-white" />
                        </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#pattern)" />
                </svg>
            </div>
        </div>
    );
}