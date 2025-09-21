import supabase from '@/utils/supabase/supabaseBrowserClient';
import { Label, TextInput } from 'flowbite-react';
import { useParams } from 'next/navigation';
import React, { memo, useEffect, useRef, useState } from 'react'
import { BiPencil, BiSave } from 'react-icons/bi';

const ChangeDiscount=()=>{
  const discountRef = useRef<HTMLInputElement>(null);
  const params = useParams<{ planId: string }>();
  const [discount, setDiscount] = useState<string>("");
  async function getPlanDiscount() {
    const { data, error } = await supabase
      .from("subscription_plan")
      .select("discount")
      .eq("subscription_plan_id", params.planId);
    if (error) throw new Error(error.message);
    setDiscount(data[0].discount);
  }
  async function handleEditBtn() {
    if (discountRef.current) {
      discountRef.current.disabled = false;
    }
  }
  async function handleSaveBtn() {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { data, error } = await supabase
      .from("subscription_plan")
      .update({ discount: discount , updated_at: new Date() })
      .eq("subscription_plan_id", params.planId)
      .select();
    if (error) throw new Error(error.message);
    if (discountRef.current) {
      discountRef.current.disabled = true;
    }
  }
  useEffect(() => {
    getPlanDiscount();
  }, []);
  return (
    <div className='mt-2'>
      <div className="my-2 block">
        <Label
          className="after:ml-0.5 after:text-red-500 after:content-['*'] text-black/80"
          htmlFor="plandiscount"
        >
          Change Discount
        </Label>
      </div>
      <div className="flex flex-row items-center justify-between">
        <TextInput
          ref={discountRef}
          className="w-[90%]"
          disabled
          id="plandiscount"
          name="plandiscount"
          type="text"
          placeholder="Enter Plan Discount"
          required
          value={discount}
          onChange={(e) => setDiscount(e.target.value)}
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
  );
}

export default memo(ChangeDiscount);