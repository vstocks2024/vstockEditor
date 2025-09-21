import supabase from '@/utils/supabase/supabaseBrowserClient';
import { Label, TextInput } from 'flowbite-react';
import { useParams } from 'next/navigation';
import React, { memo, useEffect, useRef, useState } from 'react'
import { BiPencil, BiSave } from 'react-icons/bi';

const ChangeDuration=()=> {
  const durationRef = useRef<HTMLInputElement>(null);
  const params = useParams<{ planId: string }>();
  const [duration, setDuration] = useState<string>("");
  async function getPlanDuration() {
    const { data, error } = await supabase
      .from("subscription_plan")
      .select("duration")
      .eq("subscription_plan_id", params.planId);
    if (error) throw new Error(error.message);
    setDuration(data[0].duration);
  }
  async function handleEditBtn() {
    if (durationRef.current) {
      durationRef.current.disabled = false;
    }
  }
  async function handleSaveBtn() {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { data, error } = await supabase
      .from("subscription_plan")
      .update({ duration: duration ,updated_at: new Date() })
      .eq("subscription_plan_id", params.planId)
      .select();
    if (error) throw new Error(error.message);
    if (durationRef.current) {
      durationRef.current.disabled = true;
    }
  }
  useEffect(() => {
    getPlanDuration();
  }, []);
  return (
    <div className='mt-2'>
      <div className="my-2 block">
        <Label
          className="after:ml-0.5 after:text-red-500 after:content-['*'] text-black/80"
          htmlFor="planduration"
        >
          Change Duration
        </Label>
      </div>
      <div className="flex flex-row items-center justify-between">
        <TextInput
          ref={durationRef}
          className="w-[90%]"
          disabled
          id="planduration"
          name="planduration"
          type="text"
          placeholder="Enter Plan Duration"
          required
          value={duration}
          onChange={(e) => setDuration(e.target.value)}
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

export default memo(ChangeDuration);