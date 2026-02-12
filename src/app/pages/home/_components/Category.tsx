import React, { memo } from "react";
import CategoryPunchLine from "./CategoryPunchLine";
import CategoryGroup from "./CategoryGroup";



const Category = () => {
  return (
    <div className="container mx-auto bg-[var(--color-bg-subtle)]">
      <div className="mx-4 sm:mx-8 lg:mx-12 2xl:mx-12 2xl:max-w-[1440px]">
        <div className="flex flex-col w-full font-[family-name:var(--font-open-sans)]">
          <CategoryPunchLine />
          <CategoryGroup />
        </div>
      </div>
    </div>
  );
};

export default memo(Category);
