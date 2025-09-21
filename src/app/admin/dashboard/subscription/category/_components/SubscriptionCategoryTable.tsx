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
import CategoryDateCell from "./CategoryDateCell";
import useSubscriptionCategoryContext from "@/context/useSubscriptionCategoryContext";
import SubscriptionCategoryDeleteBtn from "./SubscriptionCategoryDeleteBtn";
import CreateCategoryBtn from "./CreateCategoryBtn";
import CategoryImageURL from "./CategoryImageURL";

const SubscriptionCategoryTable = () => {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { subscriptionCategory } = useSubscriptionCategoryContext();
  console.log("subscriptionCategory", subscriptionCategory);
  return (
    <div className="overflow-x-overflow">
      <div className="flex flex-row items-center  justify-end mb-2">
        {" "}
        <CreateCategoryBtn />
      </div>
      <Table className="border rounded-[10px]" hoverable>
        <TableHead className="border-b">
          <TableRow>
            <TableHeadCell className="w-[160px] px-1 text-center">
              Image
            </TableHeadCell>
            <TableHeadCell className="w-[400px] px-1 text-center">
              Category Id
            </TableHeadCell>
            <TableHeadCell className="w-[100px] px-1 text-center">
              Name
            </TableHeadCell>
            <TableHeadCell className="w-[180px] px-1 text-center">
              Created At
            </TableHeadCell>
            <TableHeadCell className="w-[70px] px-1 text-center">
              <span className="sr-only">Edit</span>
            </TableHeadCell>
            <TableHeadCell className="w-[70px] px-1 text-center">
              <span className="sr-only">Delete</span>
            </TableHeadCell>
          </TableRow>
        </TableHead>
        <TableBody className="divide-y">
          {subscriptionCategory &&
            subscriptionCategory.map((item: any) => {
              return (
                <TableRow
                  key={nanoid().toString()}
                  className="bg-[#FAF9FB] dark:border-gray-700 dark:bg-gray-800"
                >
                  <CategoryImageURL imagePath={item.path}/>
                  <TableCell className="whitespace-wrap  bg-[#FAF9FB] text-center px-1 font-medium">
                    {item.subscription_category_id}
                  </TableCell>
                  <TableCell className="text-center bg-[#FAF9FB]">
                    {item.name}
                  </TableCell>

                  <CategoryDateCell createdAt={item.created_at} />
                  <TableCell className="bg-[#FAF9FB]">
                    <Link
                      href={`/admin/dashboard/subscription-plans/edit/${item.subscription_category_id}`}
                      className="font-medium text-[#2E67DD] hover:underline dark:text-[#2E67DD]"
                    >
                      Edit
                    </Link>
                  </TableCell>
                  <SubscriptionCategoryDeleteBtn
                    imagePath={item.path}
                  />
                </TableRow>
              );
            })}
        </TableBody>
      </Table>
    </div>
  );
};

export default memo(SubscriptionCategoryTable);
