import React from "react";
import DefaultLayout from "../.././../_components/Layouts/DefaultLayout";
import Breadcrumb from "../../../_components/Breadcrumbs/Breadcrumb";
import NewSubscriptionPlanForm from "./_components/NewSubscriptionPlanForm";
export const dynamic = 'force-dynamic';

export default function CustomersPage() {
  return (
    <DefaultLayout>
      <main className="mx-auto w-full ">
        <Breadcrumb pageName="Subscription / Plans / New" />
        <div className="container mx-auto py-2">
         <NewSubscriptionPlanForm/>
        </div>
      </main>
    </DefaultLayout>
  );
}
