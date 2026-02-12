/* eslint-disable @next/next/no-img-element */
"use client";
import React, { memo, Suspense } from "react";
import "../../../globals.css";
import Image from "next/image";
import Link from "next/link";
import LoadingVideo from "../videos/_components/LoadingVideo";
import RecommendedVideo from "./RecommendedVideo";
import LoadingVector from "../vectors/_components/LoadingVector";

const RecommendedViews = () => {
  return (
    <div className="bg-[var(--color-bg-muted)] font-[family-name:var(--font-open-sans)] pt-12 pb-10">
      <div className="flex flex-col items-center justify-between mx-4 sm:mx-8 md:mx-12 lg:mx-16">
        <div className="w-full flex flex-row justify-center items-center">
          <h2 className="text-center md:text-start font-semibold text-[var(--color-text-heading)] text-xl sm:text-2xl md:text-3xl w-full xl:max-w-[1111px] 2xl:max-w-[1440px]">
            Recommended to You
          </h2>
        </div>
        <div className="w-full flex flex-row justify-center items-center mt-10">
          <div className="flex flex-col xl:max-w-[1111px] 2xl:max-w-[1440px] justify-center items-center pb-8 gap-6 md:flex-row md:gap-8">
            {/*             
            <Link href={{pathname:"/"}}> 
            <img className="w-[264px] h-[188px] md:w-[557px] md:h-[395px] justify-self-center" src="/images/Navratri1.svg" alt=""/>
            </Link> */}
            <Link
              className="cursor-pointer flex flex-col items-center justify-center"
              href={"/"}
            >
              <Suspense fallback={<LoadingVideo/>}>
              <RecommendedVideo/>
              </Suspense>
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
              <Link href={"/pages/home"}>
              <Suspense fallback={<LoadingVector/>}>
                <Image
                  width={264}
                  height={187.217}
                  className=""
                  src="/images/r1.svg"
                  alt={""}
                />
                </Suspense>
              </Link>
              <Link href={"/pages/home"}>
              <Suspense fallback={<LoadingVector/>}>
                <Image
                  width={264}
                  height={187.217}
                  className=""
                  src="/images/r3.svg"
                  alt={""}
                />
                </Suspense>
              </Link>

              <Link href={"/"}>
              <Suspense fallback={<LoadingVector/>}>
                <Image
                  width={264}
                  height={187.217}
                  className=""
                  src="/images/r2.svg"
                  alt={""}
                />
                </Suspense>
              </Link>

              <Link href={"/"}>
              <Suspense fallback={<LoadingVector/>}>
                <Image
                  width={264}
                  height={187.217}
                  className=""
                  src="/images/r4.svg"
                  alt={""}
                />
                </Suspense>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default memo(RecommendedViews);
