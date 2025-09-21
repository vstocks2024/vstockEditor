/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeadCell,
  TableRow,
} from "flowbite-react";
import { nanoid } from "nanoid";
import Link from "next/link";
import { memo } from "react";
import CreatePlanBtn from "./CreatePlanBtn";
import PlanDateCell from "./PlanDateCell";
import useSubscriptionPlanContext from "@/context/useSubscriptionPlanContext";
import SubscriptionPlanDeleteBtn from "./SubscriptionPlanDeleteBtn";


const PlanTable = () => {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const {subscriptionPlans} = useSubscriptionPlanContext();
  console.log("subscriptionPlans", subscriptionPlans);
  return (
    <div className="overflow-x-overflow">
     <div className="flex flex-row items-center  justify-end mb-2"> <CreatePlanBtn /></div>
      <Table className="border rounded-[10px]" hoverable>
        <TableHead className="border-b border">
          <TableRow>
            <TableHeadCell className="w-[200px] px-1 text-center">Plan Id</TableHeadCell>
            <TableHeadCell className="w-[80px] px-1 text-center">Name</TableHeadCell>
            <TableHeadCell className="w-[500px] px-1 text-center">Description</TableHeadCell>
            <TableHeadCell className="w-[70px] px-1 text-center">Amount</TableHeadCell>
            <TableHeadCell className="w-[50px] px-1 text-center">Discount</TableHeadCell>
            <TableHeadCell className="w-[50px] px-1 text-center">Duration</TableHeadCell>
            <TableHeadCell className="w-[100px] px-1 text-center">Created At</TableHeadCell>
            <TableHeadCell className="w-[70px] px-1 text-center">
              <span className="sr-only">Edit</span>
            </TableHeadCell>
            <TableHeadCell className="w-[70px] px-1 text-center">
              <span className="sr-only">Delete</span>
            </TableHeadCell>
          </TableRow>
        </TableHead>
        <TableBody className="divide-y">
          {subscriptionPlans &&
            subscriptionPlans.map((item: any) => {
              return (
                <TableRow
                  key={nanoid().toString()}
                  className="bg-[#FAF9FB] dark:border-gray-700 dark:bg-gray-800"
                >
                  <TableCell className="whitespace-wrap  bg-[#FAF9FB] text-center px-1 font-medium">
                    {item.subscription_plan_id}
                  </TableCell>
                  <TableCell className="text-center bg-[#FAF9FB]">{item.name}</TableCell>
                  <TableCell className="text-justify bg-[#FAF9FB] px-1">{item.description}</TableCell>
                  <TableCell className="text-center bg-[#FAF9FB]">{item.amount}</TableCell>
                  <TableCell className="text-center bg-[#FAF9FB]">{item.discount}</TableCell>
                  <TableCell className="text-center bg-[#FAF9FB]">{item.duration}</TableCell>
                  <PlanDateCell createdAt={item.created_at}/>
                  <TableCell className="bg-[#FAF9FB]">
                    <Link
                      href={`/admin/dashboard/subscription/plans/edit/${item.subscription_plan_id}`}
                      className="font-medium text-[#2E67DD] hover:underline dark:text-[#2E67DD]"
                    >
                      Edit
                    </Link>
                  </TableCell>
   <SubscriptionPlanDeleteBtn planId={item.subscription_plan_id}/>
                </TableRow>
              );
            })}
        </TableBody>
      </Table>
    </div>
  );
};

export default memo(PlanTable);
