import React, { memo } from "react";
import FilterAndTable from "./FilterAndTable";
import { VectorsDownloadedDataProvider } from "../../../../../context/useVectorsDownloadedData";

import { LoggedInAdminContextProvider } from "@/context/useLoggedInAdmin";
import { LoggedInUserContextProvider } from "@/context/useLoggedInUser";
import { VideosDownloadedDataProvider } from "@/context/videos/useVideosDownloadedData";

const FilterAndTableContextWrapper = () => {
  return (
    <LoggedInAdminContextProvider>
      <LoggedInUserContextProvider>
        <VideosDownloadedDataProvider>
        <VectorsDownloadedDataProvider>
          <FilterAndTable />
        </VectorsDownloadedDataProvider>
        </VideosDownloadedDataProvider>
      </LoggedInUserContextProvider>
    </LoggedInAdminContextProvider>
  );
};

export default memo(FilterAndTableContextWrapper);
