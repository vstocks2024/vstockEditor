import { Fragment, memo } from "react";
import { nanoid } from "nanoid";
import { createClient } from "@/utils/supabase/server";
import Link from "next/link";

const SearchTags2 = async () => {
  const supabase = await createClient();
  const {count,error:countError}=await supabase.from("tags").select("*",{count:"exact"});
  let startIndex=0;
  if(countError) throw new Error(countError.message);
  if(count!==null){
  startIndex=Math.floor(Math.random()*count);
  if(startIndex>count-4){
       startIndex=count-4;
  }
}
  const { data, error } = await supabase.from("tags").select("*").range(startIndex, startIndex+4 );
  if (error) throw new Error(error.message);
  return (
    <>
      <div className="hidden lg:flex lg:pb-10">
        <div className="hidden lg:flex lg:flex-row lg:items-center lg:justify-center lg:gap-x-[18px]">
          {data.map((item) => {
            return (
              <Fragment key={nanoid().toString()}>
                <Link href={"/"} className=" px-3 py-1 inline-flex flex-row items-center  justify-around rounded-[75.2px]  text-white 
                bg-none  cursor-pointer border-searchtags-border border   border-solid  gap-x-2">
                  <h3 className="text-[12px] font-primary text-nowrap ">
                    {item.name}
                  </h3>
                  <span className="">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="12"
                      height="12"
                      viewBox="0 0 12 12"
                      fill="none"
                    >
                      <path
                        d="M4.59583 7.92604C6.2711 7.92604 7.62917 6.56797 7.62917 4.89271C7.62917 3.21744 6.2711 1.85938 4.59583 1.85938C2.92057 1.85938 1.5625 3.21744 1.5625 4.89271C1.5625 6.56797 2.92057 7.92604 4.59583 7.92604Z"
                        stroke="white"
                        strokeWidth="0.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M8.8453 9.14217L6.74219 7.03906"
                        stroke="white"
                        strokeWidth="0.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </Link>
              </Fragment>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default memo(SearchTags2);
