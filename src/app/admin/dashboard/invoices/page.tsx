import React from "react";
import DefaultLayout from "../_components/Layouts/DefaultLayout";
import Breadcrumb from "../_components/Breadcrumbs/Breadcrumb";
import InvoicesTable from "./_components/InvoicesTable";

export const dynamic = 'force-dynamic';
export const revalidate=0;

export default function InvoicesPage() {
  return (
    <DefaultLayout>
      <main className="mx-auto w-full ">
        <Breadcrumb pageName="Invoices" />
        <div className="container mx-auto py-2">
          <InvoicesTable/>
        </div>
      </main>
    </DefaultLayout>
  );
}
