"use client";
import React from "react";

export default function PaymentSuccess({ message }: { message?: string }) {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
            <div className="bg-white dark:bg-gray-900 rounded-xl shadow-2xl p-8 max-w-md w-full mx-4 text-center transform transition-all duration-500">
                <div className="text-6xl mb-4 animate-bounce">🎉</div>
                <h2 className="text-2xl font-semibold mb-2">Congratulations!</h2>
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-6">{message ?? "Your payment was successful."}</p>
                <p className="text-sm text-gray-500">This page will reload shortly.</p>
            </div>
        </div>
    );
}
