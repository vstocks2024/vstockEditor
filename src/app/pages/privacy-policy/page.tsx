// pages/privacy.tsx or pages/privacy/index.tsx
import React from "react";
import MainLayout from "./_components/MainLayout";
import Policy from "./_components/Policy";

export const metadata = {
  title: "Privacy Policy | V-Stocks",
};

export default function PrivacyPage() {
  return (
    <MainLayout>
      <Policy />
    </MainLayout>
  );
}
