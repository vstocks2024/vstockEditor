import supabase from '@/utils/supabase/supabaseBrowserClient';
import { Label, Textarea } from 'flowbite-react';
import { useParams } from 'next/navigation';
import React, { memo, useEffect, useRef, useState } from 'react'
import { BiPencil, BiSave } from 'react-icons/bi';

const ChangeDescription = () => {
    const despRef = useRef<HTMLTextAreaElement>(null);
  const params = useParams<{ planId: string }>();
  const [description, setDescription] = useState<string>("");

  async function getPlanDescription() {
    const { data, error } = await supabase
      .from("subscription_plan")
      .select("description")
      .eq("subscription_plan_id", params.planId);
    if (error) throw new Error(error.message);
    setDescription(data[0].description);
  }

  async function handleEditBtn() {
    if (despRef.current) {
      despRef.current.disabled = false;
    }
  }

  async function handleSaveBtn() {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { data, error } = await supabase
      .from("subscription_plan")
      .update({ description: description , updated_at: new Date() })
      .eq("subscription_plan_id", params.planId)
      .select();
    if (error) throw new Error(error.message);
    if (despRef.current) {
      despRef.current.disabled = true;
    }
  }

  useEffect(() => {
    getPlanDescription();
  }, []);
  return (
    <div>
      <div className="my-2 block">
        <Label
          className=" after:ml-0.5 after:text-red-500 after:content-['*'] text-black/80"
          htmlFor="plandescription"
        >
          Change Description
        </Label>
      </div>
      <div className="flex flex-row items-center justify-between">
        <Textarea
          className="w-[90%] h-[150px]  resize-none "
          disabled
          ref={despRef}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          id="plandescription"
          name="plandescription"
          placeholder="Enter Plan Description"
          required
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

export default memo(ChangeDescription);