"use client";
import React, { useEffect, useState } from "react";

export default function PaymentSuccess({ message }: { message?: string }) {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setProgress(prev => {
                if (prev >= 100) {
                    clearInterval(timer);
                    return 100;
                }
                return prev + 2;
            });
        }, 50);

        return () => clearInterval(timer);
    }, []);

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
            <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full mx-4 text-center transition-all duration-300 scale-100 hover:scale-105">

                {/* Success Icon */}
                <div className="relative mb-6">
                    <div className="w-24 h-24 mx-auto bg-blue-100 rounded-full flex items-center justify-center animate-pulse">
                        <div className="text-6xl animate-bounce">🎉</div>
                    </div>
                    <div className="absolute -top-1 -right-1 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold animate-ping">
                        ✓
                    </div>
                </div>

                {/* Title */}
                <h2 className="text-3xl font-bold mb-3 bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
                    Payment Successful!
                </h2>

                {/* Message */}
                <div className="mb-6 p-4 bg-blue-50 rounded-xl">
                    <p className="text-gray-700">
                        {message ?? "Thank you for your purchase! Your payment has been completed successfully."}
                    </p>
                </div>

                {/* Progress */}
                <div className="space-y-3">
                    <div className="flex justify-between items-center text-sm text-gray-600">
                        <span>Redirecting...</span>
                        <span className="font-medium">{progress}%</span>
                    </div>

                    <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
                        <div
                            className="bg-gradient-to-r from-green-500 to-blue-600 h-full rounded-full transition-all duration-300 ease-out"
                            style={{ width: `${progress}%` }}
                        />
                    </div>

                    <p className="text-xs text-gray-500 mt-2">
                        You will be automatically redirected in {Math.ceil((100 - progress) / 33.33)} seconds
                    </p>
                </div>

                {/* Button */}
                <button
                    onClick={() => window.location.reload()}
                    className="mt-6 w-full px-6 py-3 bg-gradient-to-r from-green-600 to-blue-600 text-white font-medium rounded-xl hover:from-green-700 hover:to-blue-700 transition-all duration-200 hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                >
                    Continue Now
                </button>
            </div>
        </div>
    );
}
