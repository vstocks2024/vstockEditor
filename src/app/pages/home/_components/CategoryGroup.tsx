import React, { memo, Suspense } from 'react'
import CategoryGroupOne from './CategoryGroupOne'
import CategoryGroupTwo from './CategoryGroupTwo'
import CategoryAnimationLink from './CategoryAnimationLink'
import CategoryVectorLink from './CategoryVectorLink'
import CategoryIllustrationsLink from './CategoryIllustrationsLink'
import CategoryEditorLink from './CategoryEditorLink'
import LoadingVector from '../vectors/_components/LoadingVector'
import LoadingVideo from '../videos/_components/LoadingVideo'

const CategoryGroup = () => {
  return (
    <>
      <div className="flex flex-col items-center justify-between gap-8 xl:hidden">
        <CategoryGroupOne />
        <CategoryGroupTwo />
      </div>
      <div className="hidden xl:flex xl:flex-row xl:items-center xl:justify-between xl:gap-6">
        <Suspense fallback={<LoadingVector />}><CategoryVectorLink /></Suspense>
        <Suspense fallback={<LoadingVideo />}><CategoryAnimationLink /></Suspense>
        <Suspense fallback={<LoadingVector />}><CategoryIllustrationsLink /></Suspense>
        <Suspense fallback={<LoadingVideo />}><CategoryEditorLink /></Suspense>
      </div>
    </>
  );
};

export default  memo(CategoryGroup);