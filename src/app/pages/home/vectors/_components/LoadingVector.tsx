import { Skeleton } from "@/components/ui/skeleton";
import { memo } from "react"
// import { CgSpinner } from "react-icons/cg";

const LoadingVector=()=>{
   // return (<div className="w-[400px] h-[225px] flex flex-col items-center justify-center "><CgSpinner className="animate-spin  mx-auto" size={50}/></div>);
      return ( <div className="flex flex-col  items-center justify-center space-y-3 mx-auto">
      <Skeleton className="h-[125px] w-[250px] rounded-[20px] bg-gray-200" />
      <div className="space-y-2">
        <Skeleton className="h-4 w-[250px] bg-gray-200" />
        <Skeleton className="h-4 w-[200px] bg-gray-200" />
      </div>
    </div>);
}

export default memo(LoadingVector);