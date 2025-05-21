import React, { memo } from "react";
import FilterAndTable from "./FilterAndTable";
import { VectorsDownloadedDataProvider } from "../../../../../context/useVectorsDownloadedData";
import VectorsPagination from "./VectorsPagination";
import { LoggedInAdminContextProvider } from "@/context/useLoggedInAdmin";
import { LoggedInUserContextProvider } from "@/context/useLoggedInUser";

const FilterAndTableContextWrapper = () => {
  return (
    <LoggedInAdminContextProvider>
      <LoggedInUserContextProvider>
        <VectorsDownloadedDataProvider>
          <FilterAndTable />
          <VectorsPagination />
        </VectorsDownloadedDataProvider>
      </LoggedInUserContextProvider>
    </LoggedInAdminContextProvider>
  );
};

export default memo(FilterAndTableContextWrapper);
