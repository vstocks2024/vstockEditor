"use client";

import { TableCell } from 'flowbite-react';
import React, { memo, useEffect, useState } from 'react';
// import supabase from '@/utils/supabase/supabaseBrowserClient';
import { createClient } from '@/utils/supabase/client';

type VectorsTableLikesFieldType={
vectorId:string,likes:number
}

const VectorsTableLikesField=(props:VectorsTableLikesFieldType)=>{
    const [val,setVal]=useState<number>(props.likes);
    const supabase=createClient();
   
 useEffect(()=>{
        // setVal(props.likes);
        console.log(supabase);
        console.log("Vectors Like Field",props.likes);
        const channels = supabase.channel('custom-update-channel').on(
        'postgres_changes',
        { event:"UPDATE", schema: 'public', table: 'vector_details' ,filter: `vector_id=eq.${props.vectorId}` },
        (payload) => {
          console.log('Change received!', payload)
          setVal(payload.new.likes);
        }
      ).subscribe();
      return ()=>{
        supabase.removeChannel(channels);
      }
    },[supabase,props.vectorId]);

  return (
    <TableCell className="w-[25px] text-center p-1 bg-[#FAF9FB]">
                        {val}
                        
    </TableCell>
  )
}

export default VectorsTableLikesField;