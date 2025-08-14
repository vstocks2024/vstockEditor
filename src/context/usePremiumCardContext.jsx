"use client";
import { createContext, useContext, useState, useEffect } from "react";
import { createClient } from "@/utils/supabase/client";

const PremiumCardContext = createContext();

export const PremiumCardContextProvider = ({ children }) => {
    const [monthlyCards, setMonthlyCards] = useState([]);
    const [yearlyCards, setYearlyCards] = useState([]);
    const supabase = createClient();
    
    async function getPremiumCardsData() {
     
    }
    
    async function getPremiumCards() {
  
    }
    
    useEffect(() => {
        
        
    }, []);
    
    return (
        <PremiumCardContext.Provider
        value={{}}
        >
        {children}
        </PremiumCardContext.Provider>
    );
}

export default function usePremiumCardContext() {
    return useContext(PremiumCardContext);
}