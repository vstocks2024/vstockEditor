import React from "react";
import DefaultLayout from "../../_components/Layouts/DefaultLayout";
import Breadcrumb from "../../_components/Breadcrumbs/Breadcrumb";
import SubscriptionPlanContextWrapper from "./_components/SubscriptionPlanContextWrapper";

export const dynamic = 'force-dynamic';
export const revalidate=0;

export default function SubscriptionPlansPage() {
  return (
    <DefaultLayout>
      <main className="mx-auto w-full ">
        <Breadcrumb pageName="Subscription / Plans" />
        <div className="container mx-auto py-2">
        <div className="flex flex-row items-center justify-end">
          <SubscriptionPlanContextWrapper/>
        </div>
        </div>
      </main>
    </DefaultLayout>
  );
}
