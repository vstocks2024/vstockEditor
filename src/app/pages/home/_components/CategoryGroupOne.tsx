import React, { memo, Suspense } from "react";
import CategoryVectorLink from "./CategoryVectorLink";
import CategoryAnimationLink from "./CategoryAnimationLink";
import LoadingVideo from "../videos/_components/LoadingVideo";
import LoadingVector from "../vectors/_components/LoadingVector";

const CategoryGroupOne = () => {
  return (
    <div className="flex flex-col  items-center justify-center space-y-8 md:flex-row  md:space-y-0 md:space-x-8 xl:hidden">
     <Suspense fallback={<LoadingVector/>}> <CategoryVectorLink /></Suspense>
      <Suspense fallback={<LoadingVideo/>}><CategoryAnimationLink /></Suspense>
    </div>
  );
};

export default memo(CategoryGroupOne);
