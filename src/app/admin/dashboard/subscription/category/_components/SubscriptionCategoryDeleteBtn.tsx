"use client";
import { Button, TableCell } from "flowbite-react";
import React, { memo } from "react";

import { handleSubscriptionCategoryDelete } from "@/actions/admin/dashboard/subscription-category";

const SubscriptionCategoryDeleteBtn = ({ imagePath }: { imagePath: string }) => {
  const handleSubscriptionPlanDeleteWithId = handleSubscriptionCategoryDelete.bind(null,imagePath);
  return (
    <TableCell className="bg-[#FAF9FB]">
      <form action={handleSubscriptionPlanDeleteWithId}>
    <Button  type="submit"  className="cursor-pointer"  color={"red"}>
          Delete
        </Button>
      </form>
    </TableCell>
  );
};

export default memo(SubscriptionCategoryDeleteBtn);


