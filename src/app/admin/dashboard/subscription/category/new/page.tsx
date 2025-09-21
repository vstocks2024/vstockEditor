import React from "react";
import DefaultLayout from "../../../_components/Layouts/DefaultLayout";
import Breadcrumb from "../../../_components/Breadcrumbs/Breadcrumb";
import SubscriptionCategoryNewForm from "./_components/SubscriptionCategoryNewForm";

export const dynamic = 'force-dynamic';

export default function SubscriptionCategoryNewPage() {
  return (
    <DefaultLayout>
      <main className="mx-auto w-full ">
        <Breadcrumb pageName="Subscription / Category / New" />
        <div className="container mx-auto py-2">
<SubscriptionCategoryNewForm/>
        </div>
      </main>
    </DefaultLayout>
  );
}
