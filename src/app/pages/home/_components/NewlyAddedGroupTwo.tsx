import React, { memo } from "react";
import NewlyAddedImgThree from "./NewlyAddedImgThree";
import NewlyAddedImgFour from "./NewlyAddedImgFour";

type NewlyAddedGroupTwoType={
  path3:string;
  path4:string;
}
const NewlyAddedGroupTwo = ({props}:{props:NewlyAddedGroupTwoType}) => {
  return (
    <div className="flex flex-col  items-center justify-center space-y-8 md:flex-row  md:space-y-0 md:space-x-8  xl:hidden">
    
        <NewlyAddedImgThree path={props.path3}/>
      
      
        <NewlyAddedImgFour path={props.path4} />
      
    </div>
  );
};

export default memo(NewlyAddedGroupTwo);
