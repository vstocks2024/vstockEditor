import React from "react";
import DefaultLayout from "../../_components/Layouts/DefaultLayout";
import Breadcrumb from "../../_components/Breadcrumbs/Breadcrumb";
import SubscriptionCategoryContextWrapper from "./_components/SubscriptionCategoryContextWrapper";

export const dynamic = 'force-dynamic';

export default function CustomersPage() {
  return (
    <DefaultLayout>
      <main className="mx-auto w-full ">
        <Breadcrumb pageName="Subscription / Category" />
        <div className="container mx-auto py-2">
         <SubscriptionCategoryContextWrapper/>
        </div>
      </main>
    </DefaultLayout>
  );
}
