import React from "react";
import DefaultLayout from "../../../_components/Layouts/DefaultLayout";
import Breadcrumb from "../../../_components/Breadcrumbs/Breadcrumb";
import NewVideoForm from "../_components/NewVideoForm";
import GoToVideos from "../_components/GoToVideos";

export default function NewVideosPage() {
  return (
    <DefaultLayout>
      <main className="mx-auto w-full ">
        <Breadcrumb pageName="Uploads / Videos / New" />
        <div className="container mx-auto py-2">
          <GoToVideos/>
          <NewVideoForm/>
        </div>
      </main>
    </DefaultLayout>
  );
}
