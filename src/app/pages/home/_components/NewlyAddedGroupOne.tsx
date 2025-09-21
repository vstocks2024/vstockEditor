import React, { memo, Suspense } from 'react'
import NewlyAddedImgOne from './NewlyAddedImgOne';
import NewlyAddedImgTwo from './NewlyAddedImgTwo';
import LoadingVector from '../vectors/_components/LoadingVector';


type NewlyAddedGroupOneType={
  path1:string;
  path2:string;
}

const NewlyAddedGroupOne=({props}:{props:NewlyAddedGroupOneType})=> {
  return (
    <div className="flex flex-col  items-center justify-center space-y-8 md:flex-row  md:space-y-0 md:space-x-8 xl:hidden">
     <Suspense fallback={<LoadingVector/>}> <NewlyAddedImgOne path={props.path1} /></Suspense>
      <Suspense fallback={<LoadingVector/>}><NewlyAddedImgTwo path={props.path2}/></Suspense>
      </div>
  )
}

export default memo(NewlyAddedGroupOne);