"use client";
import  { useContext,createContext, useState, useEffect } from 'react';
import { createClient } from '@/utils/supabase/client';

const SubscriptionPlanContext=createContext();

export const SubscriptionPlanContextProvider = ({children})=>{
    const [subscriptionPlans,setsubscriptionPlans]=useState([]);
    const supabase = createClient();
async function getSubscriptionPlans() {
        const { data, error } = await supabase
            .from("subscription_plan_category_view")
            .select("*");
        if (error) throw new Error(error.message);
        console.log(data);
        setsubscriptionPlans(data);
    }
    useEffect(()=>{
   getSubscriptionPlans();
    },[]);

    return (
        <SubscriptionPlanContext.Provider value={{subscriptionPlans}}>
            {children}
        </SubscriptionPlanContext.Provider>
    )
}

export default function useSubscriptionPlanContext() {
  return useContext(SubscriptionPlanContext);
}

