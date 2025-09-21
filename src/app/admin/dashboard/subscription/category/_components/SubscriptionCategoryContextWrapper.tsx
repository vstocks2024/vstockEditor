"use client";
import { SubscriptionCategoryContextProvider } from '@/context/useSubscriptionCategoryContext';
import React from 'react'
import SubscriptionCategoryTable from './SubscriptionCategoryTable';

const SubscriptionCategoryContextWrapper=()=>{
  return (
    <SubscriptionCategoryContextProvider>
        <SubscriptionCategoryTable/>
    </SubscriptionCategoryContextProvider>
  )
}

export default SubscriptionCategoryContextWrapper;