// import React from "react";
// import DefaultLayout from "../_components/Layouts/DefaultLayout";
// import Breadcrumb from "../_components/Breadcrumbs/Breadcrumb";
// import SubscribersTable from "../_components/SubscribersTable";

import { permanentRedirect } from "next/navigation";

// export const dynamic = 'force-dynamic';
// export const revalidate=0;

export default function SubscribersPage() {
  // return (
    
    // <DefaultLayout>
    //   <main className="mx-auto w-full ">
    //     <Breadcrumb pageName="Subscribers" />
    //     <div className="container mx-auto py-2">
    //         <SubscribersTable/>
    //     </div>
    //   </main>
    // </DefaultLayout>
  // );

  return permanentRedirect("/admin/dashboard/users");
}
