"use client"
import { memo } from "react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useRouter } from "next/navigation";

const PriceCardLoginAlertBtn=({title}:{title:string})=>{
const router=useRouter();
   return (<AlertDialog>
    <AlertDialogTrigger asChild>
      <button 
        className="w-full relative group active:scale-95 transition-transform duration-150"
        aria-label={`Login to select ${title} plan`}
      >
        {/* ANIMATED BACKGROUND */}
        <div className="hidden sm:block absolute -inset-0.5 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl blur opacity-40 group-hover:opacity-100 transition duration-300" />
        
        {/* BUTTON CONTENT */}
        <div className="
          relative
          w-full
          bg-white
          text-gray-900
          font-semibold
          cursor-pointer
          stroke-[#E7E9F1]
          text-center
          rounded-xl
          px-4 sm:px-6
          py-3 sm:py-4
          border border-[#E7E9F1]
          hover:border-blue-600
          hover:text-white
          hover:bg-blue-600
          transition-all
          duration-300
          text-base
          sm:text-lg
          flex
          items-center
          justify-center
          gap-2
        ">
          <span>Get Started</span>
          <svg 
            className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </div>
      </button>
    </AlertDialogTrigger>
    <AlertDialogContent className="bg-white font-primary rounded-2xl">
      <AlertDialogHeader className="font-primary">
        <AlertDialogTitle className="text-xl sm:text-2xl">Login to Continue</AlertDialogTitle>
        <AlertDialogDescription className="text-sm sm:text-base">
          You need to log in first to access premium plans
        </AlertDialogDescription>
      </AlertDialogHeader>
      <AlertDialogFooter className="font-primary flex gap-2">
        <AlertDialogCancel className="text-[#2E67DD] cursor-pointer border-[#2E67DD] hover:bg-blue-50">
          Cancel
        </AlertDialogCancel>
        <AlertDialogAction
          onClick={() =>
            router.push("/pages/login", { scroll: true })
          }
          className="bg-[#2E67DD] text-white cursor-pointer hover:bg-blue-700"
        >
          Log In
        </AlertDialogAction>
      </AlertDialogFooter>
    </AlertDialogContent>
  </AlertDialog>)
}

export default memo(PriceCardLoginAlertBtn);