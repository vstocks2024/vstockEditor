"use client";
import { Button, TableCell } from "flowbite-react";
import React, { memo } from "react";

import { handleSubscriptionPlanDelete } from "@/actions/admin/dashboard/subscription-plan";

const SubscriptionPlanDeleteBtn = ({ planId }: { planId: string }) => {
  const handleSubscriptionPlanDeleteWithId = handleSubscriptionPlanDelete.bind(null, planId);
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

export default memo(SubscriptionPlanDeleteBtn);


