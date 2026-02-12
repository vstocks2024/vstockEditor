"use client";
import React, { memo, ReactNode, useLayoutEffect } from "react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/main-sheet";

import Image from "next/image";
import Link from "next/link";
import TemplateAccordionListItem from "./TemplateAccordionListItem";

const SheetBar = ({ children }: { children: ReactNode }) => {
  const [isMounted, setIsMounted] = React.useState(false);

  function handleWindowReSize() {
    if (typeof window !== "undefined") {
      if (window.innerWidth > 1280) setIsMounted(false);
      else setIsMounted(true);
    }
  }

  useLayoutEffect(() => {
    if (typeof window !== "undefined") {
      window.addEventListener("resize", handleWindowReSize, false);
      return () => {
        window.removeEventListener("resize", handleWindowReSize, false);
      };
    }
  }, []);
  return isMounted ? (
    <Sheet>
      <SheetTrigger asChild>{children}</SheetTrigger>
      <SheetContent
        className="bg-white w-[320px] sm:w-[400px] border-none font-[family-name:var(--font-open-sans)] shadow-xl"
        side={"left"}
      >
        <SheetHeader>
          <SheetTitle className="sr-only">Menu</SheetTitle>
          <div className="bg-[var(--color-primary)] w-full px-6 py-5">
            <Link href={"/pages/home"}>
              <Image alt="V-Stocks logo" src={"/logo/vstocks2.png"} width={120} height={72} className="h-12 w-auto" />
            </Link>
          </div>
          <SheetDescription className="sr-only">Navigation links</SheetDescription>
        </SheetHeader>
        <ul className="mt-6 flex flex-col w-full gap-0.5" role="list">
          <li>
            <Link href={"/pages/home"} className="block px-4 py-3 text-base text-[var(--color-text-primary)] hover:bg-[var(--color-primary)] hover:text-white rounded-md transition focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]">
              Home
            </Link>
          </li>
          <li className="w-full">
            <TemplateAccordionListItem />
          </li>
          <li>
            <Link href={"/pages/user/downloads"} className="block px-4 py-3 text-base text-[var(--color-text-primary)] hover:bg-[var(--color-primary)] hover:text-white rounded-md transition focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]">
              My Downloads
            </Link>
          </li>
          <li>
            <Link href={"/pages/premium"} className="block px-4 py-3 text-base text-[var(--color-text-primary)] hover:bg-[var(--color-primary)] hover:text-white rounded-md transition focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]">
              Premium
            </Link>
          </li>
        </ul>
      </SheetContent>
    </Sheet>
  ) : null;
};

export default memo(SheetBar);
