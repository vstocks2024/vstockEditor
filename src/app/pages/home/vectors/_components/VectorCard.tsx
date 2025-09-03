"use client";
import { memo ,useEffect, useState  } from "react";
import Image from "next/image";
import { createClient } from "../../../../../utils/supabase/client";
import useVectorModal from "../../../../../context/useVectorModal";
import LoadingVector from "./LoadingVector";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const VectorCard= ({ card }:{card:any}) => {
    const [publicUrl, setPublicUrl] = useState<string>("");
     const { setOpenVectorModal, setSelectedVector, setSelectedVectorUrl } = useVectorModal();
  function handleVectorCardClick() {
    setSelectedVector(card);
    setSelectedVectorUrl(publicUrl);
    setOpenVectorModal(true);
  }
  useEffect(() => {
const fetchPublicUrl =   () => {
  try{
    const supabase = createClient();
  const { data :{publicUrl} } =  supabase.storage
    .from(`${process.env.NEXT_PUBLIC_SUPABASE_BUCKET_NAME}`)
    .getPublicUrl(`${card.jpeg_path}`);
    setPublicUrl(publicUrl ?? undefined);
  }
  catch(error){
    console.error("Error fetching public URL:", error);
    throw new Error("Error fetching public URL");
  }
}
fetchPublicUrl();
  },[card.jpeg_path]);

  if(publicUrl===undefined) return (<LoadingVector/>);
  return (<Image
          onClick={handleVectorCardClick}
            className="hover:border-gray-200  aspect-auto  hover:shadow-xl hover:shadow-gray-400 rounded-md cursor-pointer mx-auto"
            alt={card.name}
            src={publicUrl ? publicUrl : process.env.NEXT_PUBLIC_PLACEHOLDER_URL!}
            width={400}
            height={400}
          />)
};

export default memo(VectorCard);
