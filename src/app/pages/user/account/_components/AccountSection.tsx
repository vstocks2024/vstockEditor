"use client"
import { memo } from "react";
import ConnectedAccounts from "./ConnectedAccounts";
import Notifications from "./Notifications";
import DeleteBtn from "./DeleteBtn";
import useUserSubscriptionDetails from "@/context/useUserSubscriptionDetails";

const AccountSection = () => {
  const { categoryName, loading } = useUserSubscriptionDetails();
  return (
    <div className=" mx-0 lg:mx-[120px]">
      <div className="mb-4">
        <strong>Subscription:</strong>{" "}
        {loading ? "Checking..." : (categoryName ? categoryName.toUpperCase() : "FREE")}
      </div>
      <ConnectedAccounts />
      <Notifications />
      <DeleteBtn />
    </div>
  );
};

export default memo(AccountSection);