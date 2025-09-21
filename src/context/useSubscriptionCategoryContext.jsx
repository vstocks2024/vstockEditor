"use client";
import  { useContext,createContext, useState, useEffect } from 'react';
import { createClient } from '@/utils/supabase/client';

const SubscriptionCategoryContext=createContext();

export const SubscriptionCategoryContextProvider = ({children})=>{
    const [subscriptionCategory,setSubscriptionCategory]=useState([]);
    const supabase = createClient();
async function getSubscriptionCategory() {
        const { data, error } = await supabase
            .from("subscription_category")
            .select("*");
        if (error) throw new Error(error.message);
        console.log(data);
        setSubscriptionCategory(data);
    }
    useEffect(()=>{
   getSubscriptionCategory();
    },[]);

    return (
        <SubscriptionCategoryContext.Provider value={{subscriptionCategory}}>
            {children}
        </SubscriptionCategoryContext.Provider>
    )
}

export default function useSubscriptionCategoryContext() {
  return useContext(SubscriptionCategoryContext);
}

