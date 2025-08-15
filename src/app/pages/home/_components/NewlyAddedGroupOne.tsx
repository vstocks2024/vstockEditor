import React, { memo, Suspense } from 'react'
import NewlyAddedImgOne from './NewlyAddedImgOne';
import NewlyAddedImgTwo from './NewlyAddedImgTwo';
import LoadingVector from '../vectors/_components/LoadingVector';


const NewlyAddedGroupOne=()=> {
  return (
    <div className="flex flex-col  items-center justify-center space-y-8 md:flex-row  md:space-y-0 md:space-x-8 xl:hidden">
      <Suspense fallback={<LoadingVector/>}><NewlyAddedImgOne/></Suspense>
      <Suspense fallback={<LoadingVector/>}><NewlyAddedImgTwo/></Suspense>
      </div>
  )
}

export default memo(NewlyAddedGroupOne);