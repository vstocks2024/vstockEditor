"use client";

import { useEffect } from "react";
import useLoggedInUser from "@/context/useLoggedInUser";

export default function SubscriptionExpiryCheck(){

  const { loggedInUser } = useLoggedInUser();

  useEffect(()=>{

    if(!loggedInUser?.id) return;

    fetch("/api/subscription/check-expiry",{
      method:"POST",
      headers:{ "Content-Type":"application/json" },
      body:JSON.stringify({ userId: loggedInUser.id })
    })
    .catch(()=>{});

  },[loggedInUser?.id]);

  return null;
}
