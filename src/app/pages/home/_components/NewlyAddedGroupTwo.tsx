import React, { memo, Suspense } from "react";
import NewlyAddedImgThree from "./NewlyAddedImgThree";
import NewlyAddedImgFour from "./NewlyAddedImgFour";
import LoadingVector from "../vectors/_components/LoadingVector";

type NewlyAddedGroupTwoType = {
  path3: string;
  path4: string;
};
const NewlyAddedGroupTwo = ({ props }: { props: NewlyAddedGroupTwoType }) => {
  return (
    <div className="flex flex-col  items-center justify-center space-y-8 md:flex-row  md:space-y-0 md:space-x-8  xl:hidden">
      <Suspense fallback={<LoadingVector />}>
        {" "}
        <NewlyAddedImgThree path={props.path3} />
      </Suspense>
      <Suspense fallback={<LoadingVector />}>
        <NewlyAddedImgFour path={props.path4} />
      </Suspense>
    </div>
  );
};

export default memo(NewlyAddedGroupTwo);
