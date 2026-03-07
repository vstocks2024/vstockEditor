import Link from "next/link";
import { memo } from "react";
import NewlyAddedGroup from "./NewlyAddedGroup";
const NewlyAdded = () => {
  return (
    <div className="flex mt-12 flex-col items-center justify-between gap-6 mx-4 sm:mx-8 md:mx-12 lg:mx-16">
      <div className="hidden lg:flex lg:flex-row lg:items-center lg:justify-between w-full 2xl:max-w-[1440px]">
        <h2 className="font-[family-name:var(--font-open-sans)] text-xl sm:text-2xl md:text-3xl font-semibold text-[var(--color-text-primary)]">
          Newly Added
        </h2>
        <Link
          className="text-sm md:text-base font-medium text-[var(--color-primary)] hover:underline underline-offset-2 transition"
          href="/pages/home/vectors?page=1"
        >
          View All
        </Link>
      </div>
      <NewlyAddedGroup />
      <div className="flex justify-center py-2 items-center lg:hidden">
      <Link
        href="/pages/home/vectors?page=1"
        className="text-sm font-medium text-[var(--color-primary)] hover:underline underline-offset-2 transition"
      >
        View All
      </Link>
      </div>
    </div>
  );
};

export default memo(NewlyAdded);
