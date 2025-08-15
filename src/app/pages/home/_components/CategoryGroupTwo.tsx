import React, { memo, Suspense } from 'react';
import CategoryEditorLink from "./CategoryEditorLink";
import CategoryIllustrationsLink from "./CategoryIllustrationsLink";
import LoadingVector from '../vectors/_components/LoadingVector';
import LoadingVideo from '../videos/_components/LoadingVideo';

const CategoryGroupTwo=()=> {
  return (
       <div className="flex flex-col  items-center justify-center space-y-8 md:flex-row  md:space-y-0 md:space-x-8  xl:hidden" >
          <Suspense fallback={<LoadingVector/>}><CategoryIllustrationsLink/></Suspense>
          <Suspense fallback={<LoadingVideo/>}><CategoryEditorLink/></Suspense>
       </div>
  )
}

export default  memo(CategoryGroupTwo);