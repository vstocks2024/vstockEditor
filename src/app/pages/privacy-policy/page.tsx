import React from "react";

export const metadata = {
    title: "Privacy Policy | V-Stocks",
};

export default function PrivacyPolicyPage() {
    return (
        <main className="min-h-screen flex items-center justify-center p-8">
            <div className="max-w-3xl text-center">
                <h1 className="text-3xl font-semibold mb-4">Privacy Policy</h1>
                <p className="text-lg text-muted-foreground mb-6">This page is coming soon.</p>
                <p className="text-sm text-muted-foreground">We will publish our privacy policy here shortly. If you need immediate assistance, contact support.</p>
            </div>
        </main>
    );
}
import MainLayout from "./_components/MainLayout";
import Policy from "./_components/Policy";

export default function PrivacyPage() {
    return (<MainLayout>
        <Policy />
    </MainLayout>);
}