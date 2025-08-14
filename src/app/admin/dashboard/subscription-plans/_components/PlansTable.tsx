/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import {
  Button,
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
import SubscriptionDeleteBtn from "./SubscriptionPlanDeleteBtn";
import SubscriptionPlanDeleteBtn from "./SubscriptionPlanDeleteBtn";


const PlanTable = () => {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const {subscriptionPlans} = useSubscriptionPlanContext();
  console.log("subscriptionPlans", subscriptionPlans);
  return (
    <div className="overflow-x-overflow">
     <div className="flex flex-row items-center  justify-end mb-2"> <CreatePlanBtn /></div>
      <Table className="border rounded-[10px]" hoverable>
        <TableHead>
          <TableRow>
            <TableHeadCell className="w-[200px] px-1 text-center">Plan Id</TableHeadCell>
            <TableHeadCell className="w-[80px] px-1 text-center">Category</TableHeadCell>
            <TableHeadCell className="w-[500px] px-1 text-center">Description</TableHeadCell>
            <TableHeadCell className="w-[70px] px-1 text-center">Price</TableHeadCell>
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
                  className="bg-white dark:border-gray-700 dark:bg-gray-800"
                >
                  <TableCell className="whitespace-wrap text-center px-1 font-medium text-gray-900 dark:text-white">
                    {item.plan_id}
                  </TableCell>
                  <TableCell className="text-center">{item.category}</TableCell>
                  <TableCell className="text-center px-1">{item.description}</TableCell>
                  <TableCell className="text-center">{item.price}</TableCell>
                  <TableCell className="text-center">{item.discount}</TableCell>
                  <TableCell className="text-center">{item.duration}</TableCell>
                  <PlanDateCell createdAt={item.created_at}/>
                  <TableCell>
                    <Link
                      href={`/admin/dashboard/subscription-plans/edit/${item.plan_id}`}
                      className="font-medium text-[#2E67DD] hover:underline dark:text-[#2E67DD]"
                    >
                      Edit
                    </Link>
                  </TableCell>
   <SubscriptionPlanDeleteBtn planId={item.plan_id}/>
                </TableRow>
              );
            })}
        </TableBody>
      </Table>
    </div>
  );
};

export default memo(PlanTable);
