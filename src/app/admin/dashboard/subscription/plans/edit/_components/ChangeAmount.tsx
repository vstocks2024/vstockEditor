import supabase from '@/utils/supabase/supabaseBrowserClient';
import { Label, TextInput } from 'flowbite-react';
import { useParams } from 'next/navigation';
import React, { memo, useEffect, useRef, useState } from 'react'
import { BiPencil, BiSave } from 'react-icons/bi';

const ChangeAmount=()=> {
      const priceRef = useRef<HTMLInputElement>(null);
      const params = useParams<{ planId: string }>();
      const [amount, setAmount] = useState<string>("");
      async function getAmount() {
        const { data, error } = await supabase
          .from("subscription_plan")
          .select("amount")
          .eq("subscription_plan_id", params.planId)
        if (error) throw new Error(error.message);
        setAmount(data[0].amount);
      }
      async function handleEditBtn() {
        if (priceRef.current) {
          priceRef.current.disabled = false;
        }
      }
      async function handleSaveBtn() {
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const { data, error } = await supabase
          .from("subscription_plan")
          .update({ amount: amount, updated_at: new Date() })
          .eq("subscription_plan_id", params.planId)
          .select();
        if (error) throw new Error(error.message);
        if (priceRef.current) {
          priceRef.current.disabled = true;
        }
      }
      useEffect(() => {
        getAmount();
      }, []);
      return (
        <div className='mt-2'>
          <div className="my-2 block">
            <Label
              className="after:ml-0.5 after:text-red-500 after:content-['*']  text-black/80"
              htmlFor="planprice"
            >
              Change Amount
            </Label>
          </div>
          <div className="flex flex-row items-center justify-between">
            <TextInput
              ref={priceRef}
              className="w-[90%]"
              disabled
              id="planprice"
              name="planprice"
              type="text"
              placeholder="Enter Amount"
              required
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
            <BiPencil
              className="cursor-pointer"
              onClick={handleEditBtn}
              size={24}
              color='#666'
            />
            <BiSave color='#666' className="cursor-pointer" onClick={handleSaveBtn} size={24} />
          </div>
        </div>
      
  )
}

export default memo(ChangeAmount);