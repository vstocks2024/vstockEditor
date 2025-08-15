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
    <div className="bg-[#F1F4FB] font-primary pt-10">
      <div className="flex  flex-col items-center justify-between mx-[10px] sm:mx-[50px] md:mx-[80px] lg:mx-[120px]">
        <div className="w-full flex flex-row justify-center items-center">
          <h2 className="text-center font-semibold md:text-start text-[#001A5B] not-italic text-nowrap text-[20px] sm:text-[22px] md:text-[24px] lg:text-[26px] xl:text-[28px] w-full xl:max-w-[1111px] 2xl:max-w-[1440px]">
            Recommended to You
          </h2>
        </div>
        <div className="w-full flex flex-row justify-center items-center mt-10">
          <div className="flex flex-col xl:max-w-[1111px] 2xl:max-w-[1440px]  justify-center items-center pb-6  gap-y-4 md:gap-y-0   md:flex-row md:space-x-8">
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

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-8 gap-y-4">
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
