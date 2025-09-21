import React from "react";
import DefaultLayout from "../../../../_components/Layouts/DefaultLayout";
import Breadcrumb from "../../../../_components/Breadcrumbs/Breadcrumb";
import EditSubscriptionPlanForm from "../_components/EditSubscriptionPlanForm";

export const dynamic = 'force-dynamic';

export default function CustomersPage() {
  return (
    <DefaultLayout>
      <main className="mx-auto w-full ">
        <Breadcrumb pageName="Subscription Plans / Edit" />
        <div className="container mx-auto py-2">
         <EditSubscriptionPlanForm/>
        </div>
      </main>
    </DefaultLayout>
  );
}
