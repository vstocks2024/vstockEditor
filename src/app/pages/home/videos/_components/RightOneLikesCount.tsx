"use client";

import useVideoModal from '@/context/videos/useVideoModal';
import supabase from '@/utils/supabase/supabaseBrowserClient';
import React, { memo, useEffect,useState } from 'react';

const RightOneLikesCount=()=>{
  const [likes,setLikes] = useState(0);
  const {selectedVideo} = useVideoModal();
  
  useEffect(()=>{
    const channels = supabase.channel('custom-update-channel').on(
    'postgres_changes',
    { event:"UPDATE", schema: 'public', table: 'video_details' ,filter: `video_id=eq.${selectedVideo.video_id}` },
    (payload) => {
      console.log('Change received!', payload)
      setLikes(payload.new.likes);
    }
  ).subscribe();
  return ()=>{
    supabase.removeChannel(channels);
  }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  },[supabase,selectedVideo.video_id]);
  return (
    <span className='text-xs'>{likes}&nbsp;likes</span>
  )
}

export default memo(RightOneLikesCount);