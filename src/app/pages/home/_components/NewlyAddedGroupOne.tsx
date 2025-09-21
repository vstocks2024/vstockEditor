import React, { memo } from 'react'
import NewlyAddedImgOne from './NewlyAddedImgOne';
import NewlyAddedImgTwo from './NewlyAddedImgTwo';


type NewlyAddedGroupOneType={
  path1:string;
  path2:string;
}

const NewlyAddedGroupOne=({props}:{props:NewlyAddedGroupOneType})=> {
  return (
    <div className="flex flex-col  items-center justify-center space-y-8 md:flex-row  md:space-y-0 md:space-x-8 xl:hidden">
      <NewlyAddedImgOne path={props.path1} />
      <NewlyAddedImgTwo path={props.path2}/>
      </div>
  )
}

export default memo(NewlyAddedGroupOne);