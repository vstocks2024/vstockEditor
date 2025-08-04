"use client";
import { memo ,Suspense,use } from "react";
import Image from "next/image";
import { createClient } from "../../../../../utils/supabase/client";
import useVectorModal from "../../../../../context/useVectorModal";
import LoadingVector from "./LoadingVector";

async function fetchPublicUrl(url:string){
  const supabase = createClient();
  const { data :{publicUrl} } =  supabase.storage
    .from(`${process.env.NEXT_PUBLIC_SUPABASE_BUCKET_NAME}`)
    .getPublicUrl(`${url}`);
  return publicUrl;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const  VectorCard=({ card }:{card:any})=>{
  return (<Suspense  fallback={<LoadingVector/>}>
     <Vector cardData={card}/>
  </Suspense>)
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const Vector= ({ cardData }:{cardData:any}) => {
  // console.log(cardData);
  const { setOpenVectorModal, setSelectedVector, setSelectedVectorUrl } = useVectorModal();
  const publicUrl = use(fetchPublicUrl(cardData.jpeg_path));
  function handleVectorCardClick() {
    console.log(cardData);
    setSelectedVector(cardData);
    setSelectedVectorUrl(publicUrl);
    setOpenVectorModal(true);
  }

  return (<Image
          onClick={handleVectorCardClick}
            className="hover:border-gray-200  aspect-auto  hover:shadow-xl hover:shadow-gray-400 rounded-md cursor-pointer mx-auto"
            loading="lazy"
            alt=""
            src={publicUrl}
            width={400}
            height={400}
          />)
};

export default memo(VectorCard);
