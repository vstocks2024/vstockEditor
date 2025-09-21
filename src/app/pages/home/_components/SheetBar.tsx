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
        className="bg-white w-[320px] sm:w-[540px]  
      border-none font-primary"
        side={"left"}
      >
        <SheetHeader>
          <SheetTitle>
            <div className="bg-[#2E67DD] w-full p-6">
              <Image
                alt="logo"
                src={"/logo/vstocks2.png"}
                width={125}
                height={75}
              />
            </div>
          </SheetTitle>
          <SheetDescription></SheetDescription>
        </SheetHeader>
        <ul className="mt-5 flex flex-col items-center justify-start w-full">
          <li className="hover:bg-[#2E67DD]  font-normal px-4 py-2 text-[16px] hover:text-white cursor-pointer w-full">
            <Link href={"/pages/home"}>Home</Link>
          </li>
          <li className="w-full">
            <TemplateAccordionListItem />
          </li>
          <li className="hover:bg-[#2E67DD]  font-normal px-4 py-2 text-[16px] hover:text-white cursor-pointer w-full">
            <Link href={"/pages/user/downloads"}>My Downloads</Link>
          </li>
          <li className="hover:bg-[#2E67DD]  font-normal px-4 py-2 text-[16px] hover:text-white cursor-pointer w-full">
            <Link href={"/pages/premium"}>Premium</Link>
          </li>
        </ul>
      </SheetContent>
    </Sheet>
  ) : null;
};

export default memo(SheetBar);
