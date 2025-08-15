import React, { memo, Suspense } from "react";
import NewlyAddedImgThree from "./NewlyAddedImgThree";
import NewlyAddedImgFour from "./NewlyAddedImgFour";
import LoadingVector from "../vectors/_components/LoadingVector";

const NewlyAddedGroupTwo = () => {
  return (
    <div className="flex flex-col  items-center justify-center space-y-8 md:flex-row  md:space-y-0 md:space-x-8  xl:hidden">
      <Suspense fallback={<LoadingVector />}>
        <NewlyAddedImgThree />
      </Suspense>
      <Suspense fallback={<LoadingVector />}>
        <NewlyAddedImgFour />
      </Suspense>
    </div>
  );
};

export default memo(NewlyAddedGroupTwo);
