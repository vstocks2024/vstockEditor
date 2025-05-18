"use client";

import React, { memo } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { BsSortAlphaDown } from "react-icons/bs";
import { BsSortAlphaDownAlt } from "react-icons/bs";
import { MdKeyboardArrowDown } from "react-icons/md";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

const SortBy = () => {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const router = useRouter();
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const sp = new URLSearchParams(searchParams);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button className="flex flex-row items-center justify-center space-x-2 border-none focus:outline-none">
          <label className="text-[20px] font-normal not-italic text-center font-primary">
            Sort By
          </label>
          <MdKeyboardArrowDown
            className="cursor-pointer"
            color="black"
            size={24}
          />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56 bg-white border border-gray-300 p-2 text-[16px]">
        <DropdownMenuLabel className="font-primary">Sort By</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          className={`font-primary flex flex-row items-center justify-start cursor-pointer focus:outline-none relative px-4`}
          onClick={() => {
            sp.set("sort", "asc");
            router.push(`${pathname}?${sp.toString()}`, { scroll: false });
          }}
        >
          <span
            className={`${
              sp.get("sort") === "asc"
                ? "before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:content-['✓']"
                : ""
            } cursor-pointer`}
          >
            Alphabetically
          </span>
          <BsSortAlphaDown size={16} />
        </DropdownMenuItem>
        <DropdownMenuItem
          className="font-primary cursor-pointer flex flex-row items-center justify-start relative px-4 focus:outline-none"
          onClick={() => {
            sp.set("sort", "desc");
            router.push(`${pathname}?${sp.toString()}`, { scroll: false });
          }}
        >
                    <span
            className={`${
              sp.get("sort") === "desc"
                ? "before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:content-['✓']"
                : ""
            } cursor-pointer`}
          >Alphabetically</span>
          <BsSortAlphaDownAlt size={16} />
        </DropdownMenuItem>
        <DropdownMenuItem
          className="font-primary cursor-pointer flex flex-row items-center justify-start relative px-4 focus:outline-none"
          onClick={() => {
            sp.set("sort", "popular");
            router.push(`${pathname}?${sp.toString()}`, { scroll: false });
          }}
        >
                    <span
            className={`${
              sp.get("sort") === "popular"
                ? "before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:content-['✓']"
                : ""
            } cursor-pointer`}
          >Most Popular</span>
        </DropdownMenuItem>
        <DropdownMenuItem
          className="font-primary cursor-pointer flex flex-row items-center justify-start relative px-4 focus:outline-none"
          onClick={() => {
            sp.set("sort", "oldest");
            router.push(`${pathname}?${sp.toString()}`, { scroll: false });
          }}
        >
                    <span
            className={`${
              sp.get("sort") === "oldest"
                ? "before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:content-['✓']"
                : ""
            } cursor-pointer`}
          >Date</span>
        </DropdownMenuItem>
        <DropdownMenuItem
          className="font-primary cursor-pointer flex flex-row items-center justify-start relative px-4 focus:outline-none"
          onClick={() => {
            sp.set("sort", "newest");
            router.push(`${pathname}?${sp.toString()}`, { scroll: false });
          }}
        >
                    <span
            className={`${
              sp.get("sort") === "newest"
                ? "before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:content-['✓']"
                : ""
            } cursor-pointer`}
          >Most Relevant</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default memo(SortBy);
