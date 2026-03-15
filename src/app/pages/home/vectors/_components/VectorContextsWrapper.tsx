import React, { memo } from "react";
import CombineFilters from "./CombineFilters";
import VectorsGrid from "./VectorsGrid";
import VectorsPagination from "./VectorsPagination";

const VectorContextsWrapper = () => (
  <>
    <CombineFilters />
    <VectorsGrid />
    <VectorsPagination />
  </>
);

export default memo(VectorContextsWrapper);
