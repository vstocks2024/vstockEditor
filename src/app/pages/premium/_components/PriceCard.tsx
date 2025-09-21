"use client";
import useLoggedInAdmin from "@/context/useLoggedInAdmin";
import useLoggedInUser from "@/context/useLoggedInUser";
import Image from "next/image";
import { useRouter } from "next/navigation";
import PriceCardLoginAlertBtn from "./PriceCardLoginAlertBtn";
import { memo } from "react";

// export type PriceCardType = {
//   picurl: string;
//   plan: string;
//   desc: string;
//   money: number;
//   avaliability: string;
// };


export type PriceCardType= {
   subscription_plan_id: string;
   name: string;
   path:string;
  duration: string;
  description: string;
    discount: number;
    amount: number;
};

const PriceCard = ({ props }: { props: PriceCardType }) => {
  const router = useRouter();
  const { loggedInUser } = useLoggedInUser();
  const { loggedInAdmin } = useLoggedInAdmin();
  function handlePriceCheckout() {
    if (!loggedInUser && !loggedInAdmin)
      router.push("/pages/login", { scroll: true });
    else if (
      (loggedInUser && !loggedInAdmin) ||
      (!loggedInUser && loggedInAdmin)
    )
      router.push("/pages/checkout", { scroll: true });
  }
  return (
    <>
      <div className="flex flex-col items-center justify-center font-primary">
        <div
          className={`relative px-6 py-9 sm:px-8 sm:py-12 border shadow-sm  focus:border-solid rounded-[21.21px] bg-[#FDFDFE] w-[280px] sm:max-w-[330px] h-[500px]  hover:border-[#5E5CEE]  m-0.5 flex flex-col items-center justify-between`}
        >
          {props.name === "Basic" ? (
            <div className="absolute top-2.5 right-2.5 items-center justify-end  w-full inline-flex flex-row">
              <span className="bg-[#2E67DD] text-white px-4 text-[12px] py-0.5 rounded-tl-[20.45px] rounded-bl-[0] rounded-tr-[15.10px] rounded-br-[15.10px]">
                Recommended
              </span>
            </div>
          ) : null}
          <div className=" m-0.5 p-0.5 flex flex-col">
            <div className="m-0.5 p-0.5 inline-flex flex-row justify-start items-center gap-2">
              <Image
                src={`${process.env.NEXT_PUBLIC_SUPABASE_IMAGE_URL}/${props.path}`}
                className="m-2"
                alt=""
                width="65"
                height="25"
              />
              <h1 className="font-roboto500 font-semibold text-[26px] text-center">
                {props.name}
              </h1>
            </div>
          </div>
          <div className="m-0.5 p-0.5">
            <h5 className="text-justify text-[16px] font-roboto500">
              {props.description}
            </h5>
          </div>
          <div className=" m-0.5 p-0.5">
            <div className=" m-0.5 p-0.5 inline-flex flex-row  items-center justify-center">
              <sup className=" uppercase font-roboto500   text-[22px]">RS</sup>
              &nbsp;
              <h1 className="uppercase font-roboto500 text-[66px]">
                {Math.ceil(props.amount*(1-props.discount/100))}
              </h1>
            </div>
          </div>
          <div className=" m-0.5 p-0.5">
            {(loggedInUser && !loggedInAdmin) ||
            (!loggedInUser && loggedInAdmin) ? (
              <button
                onClick={handlePriceCheckout}
                className="text-black cursor-pointer capitalize  stroke-[#E7E9F1] text-center bg-white rounded-[48px] px-[30px] py-[18px] border border-[#E7E9F1] hover:border-none font-roboto500 text-[19px] hover:text-[#FEFEFE] hover:bg-[#3580F0]"
              >
                {props.name}
              </button>
            ) : (
              <PriceCardLoginAlertBtn title={props.name}/>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default memo(PriceCard);