"use client";
import { SubscriptionPlanContextProvider } from '@/context/useSubscriptionPlanContext'
import React from 'react'
import PlansTable from './PlansTable'

const SubscriptionPlanContextWrapper=()=>{
  return (
    <SubscriptionPlanContextProvider>
        <PlansTable/>
    </SubscriptionPlanContextProvider>
  )
}

export default SubscriptionPlanContextWrapper;