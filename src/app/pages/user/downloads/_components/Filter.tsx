"use client";
import { CiFileOn } from "react-icons/ci";
import { memo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import FileVectorBtn from "./FileVectorBtn";
import FileVideosBtn from "./FileVideosBtn";

const Filter=()=>{
  const pathname= usePathname();
  const searchParams=useSearchParams();
  const sp=new URLSearchParams(searchParams);
  const router=useRouter();
  function handleClearAll(){
  sp.delete("license");
  sp.delete("orientation");
  sp.delete("format");
  sp.delete("color");
  router.push(`${pathname}?${sp.toString()}`, { scroll: false });
  }
 return (
    <div className="block xl:flex xl:mr-2">
      <div className={`rounded-r-xl p-1  shadow-xl  w-[250px]  h-fit bg-white`}>
        <div className="flex flex-row items-center justify-between ml-2">
          <div className="flex items-center w-1/2">
            <span className="text-lg font-primary">Fliter</span>
          </div>
          <div className="flex justify-end items-end w-1/2">
            <Button  onClick={handleClearAll} className="border text-[12px] font-primary
              cursor-pointer hover:text-white hover:border-white
             hover:bg-[#2E67DD] border-black px-2 py-1 rounded-md">
              Clear All
            </Button>
          </div>
        </div>
        <div className="flex flex-col w-full justify-start px-2 py-3 gap-2">
          <div className="flex items-center justify-start px-1.5 py-1">
            <CiFileOn color="black" size={18} />
            &nbsp;&nbsp;<h4 className="text-lg text-black font-semibold font-primary">Asset Type</h4>
          </div>
          <div className="flex flex-row items-center justify-start space-x-2">
           <FileVectorBtn/>
           <FileVideosBtn/>
          </div>
        </div>
       </div>
      </div>
  );
}


export default memo(Filter);