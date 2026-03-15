import React, { memo } from 'react';
import Image from 'next/image';
import { createClient } from '@/utils/supabase/client';
import useVectorsData from '@/context/useVectorsData';
import useVectorModal from '@/context/useVectorModal';

type SimilarVectorCardPropsType = {
  vectorId: string;
  jpegPath: string;
}

const SimilarVectorCard = ({ props }: { props: SimilarVectorCardPropsType }) => {
  const supabase = createClient();
  const { data: { publicUrl } } = supabase.storage
    .from(`${process.env.NEXT_PUBLIC_SUPABASE_BUCKET_NAME}`)
    .getPublicUrl(`${props.jpegPath}`);

  const { vectors } = useVectorsData();
  const { setSelectedVector } = useVectorModal();

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const result = vectors.find((obj: any) => obj.vector_id === props.vectorId);
  const license = (result?.license ?? "free").toString().toLowerCase();
  const badgeClass = license === "premium" ? "bg-amber-600 text-white" : "bg-emerald-600 text-white";

  function handleClickSimilarVector() {
    setSelectedVector(result ?? null)
  }

  return (
    <>
      <div className="relative mx-auto">
        <span className={`absolute top-2 left-2 text-xs px-2 py-0.5 rounded-full font-semibold ${badgeClass}`}>{license === "premium" ? "Premium" : "Free"}</span>
        <Image
          onClick={handleClickSimilarVector}
          className="hover:border-gray-200 aspect-auto  hover:shadow-xl hover:shadow-gray-400 rounded-md cursor-pointer"
          width={400}
          height={400}
          src={publicUrl}
          alt="Similar Vector Card"
        />
      </div>
    </>
  )
}

export default memo(SimilarVectorCard)