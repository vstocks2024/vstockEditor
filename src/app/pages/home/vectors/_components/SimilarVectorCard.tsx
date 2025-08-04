"use client";
import React, { memo, Suspense, use } from 'react';
import Image from 'next/image';
import { createClient } from '@/utils/supabase/client';
import useVectorsData from '@/context/useVectorsData';
import useVectorModal from '@/context/useVectorModal';
import LoadingVector from './LoadingVector';
type SimilarVectorCardPropsType={
    vectorId:string;
    jpegPath:string;
}

async function fetchPublicUrl(url:string){
  const supabase = createClient();
  const { data :{publicUrl} } =  supabase.storage
    .from(`${process.env.NEXT_PUBLIC_SUPABASE_BUCKET_NAME}`)
    .getPublicUrl(`${url}`);
  return publicUrl;
}

const SimilarVectorCard = ({ props }: { props: SimilarVectorCardPropsType }) => {
    return (<Suspense  fallback={<LoadingVector/>}>
       <SimilarVector props={props}/>
    </Suspense>)
}


const SimilarVector=({props}:{props:SimilarVectorCardPropsType})=>{

  const {vectors}= useVectorsData();
  const {setSelectedVector}=useVectorModal();
  const publicUrl = use(fetchPublicUrl(`${props.jpegPath}`));

  function handleClickSimilarVector(){
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const result = vectors.find((obj:any) => obj.vector_id === props.vectorId);
  // console.log(result);
  setSelectedVector(result)
  }

    return (
        <>
        <Image
        onClick={handleClickSimilarVector}
           className="hover:border-gray-200 aspect-auto  hover:shadow-xl hover:shadow-gray-400 rounded-md cursor-pointer mx-auto"
            width={400}
            height={400}
            src={publicUrl}
            alt="Similar Vector Card"
            />
        </>
      )
}

export default memo(SimilarVectorCard)