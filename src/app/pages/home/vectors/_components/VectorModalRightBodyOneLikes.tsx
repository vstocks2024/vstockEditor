"use client";

import useVectorModal from '@/context/useVectorModal';
import supabase from '@/utils/supabase/supabaseBrowserClient';
import React, { memo, useEffect,useState } from 'react';

const VectorModalRightBodyOneLikes=()=>{
  
  const {selectedVector} =  useVectorModal();
  const [likes,setLikes] = useState(selectedVector.likes);
  console.log(selectedVector.vector_id);
  console.log(selectedVector.likes);
  useEffect(()=>{
    setLikes(selectedVector.likes);
    const channels = supabase.channel('custom-update-channel').on(
    'postgres_changes',
    { event:"UPDATE", schema: 'public', table: 'vector_details' ,filter: `vector_id=eq.${selectedVector.vector_id}` },
    (payload) => {
      console.log('Change received!', payload)
      setLikes(payload.new.likes);
    }
  ).subscribe();
  return ()=>{
    supabase.removeChannel(channels);
  }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  },[supabase,selectedVector.vector_id]);
  return (
    <span className='text-xs'>{likes}&nbsp;likes</span>
  )
}

export default memo(VectorModalRightBodyOneLikes);



