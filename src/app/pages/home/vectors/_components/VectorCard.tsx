"use client";
import { memo, useEffect, useState } from "react";
import Image from "next/image";
import { createClient } from "../../../../../utils/supabase/client";
import useVectorModal from "../../../../../context/useVectorModal";
import LoadingVector from "./LoadingVector";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const VectorCard = ({ card }: { card: any }) => {
  const [publicUrl, setPublicUrl] = useState<string>("");
  const { setOpenVectorModal, setSelectedVector, setSelectedVectorUrl } = useVectorModal();
  function handleVectorCardClick() {
    setSelectedVector(card);
    setSelectedVectorUrl(publicUrl);
    setOpenVectorModal(true);
  }
  useEffect(() => {
    const fetchPublicUrl = () => {
      try {
        const supabase = createClient();
        const { data: { publicUrl } } = supabase.storage
          .from(`${process.env.NEXT_PUBLIC_SUPABASE_BUCKET_NAME}`)
          .getPublicUrl(`${card.jpeg_path}`);
        setPublicUrl(publicUrl ?? undefined);
      }
      catch (error) {
        console.error("Error fetching public URL:", error);
        throw new Error("Error fetching public URL");
      }
    }
    fetchPublicUrl();
  }, [card.jpeg_path]);

  if (publicUrl === undefined) return (<LoadingVector />);
  const license = (card?.license ?? "free").toString().toLowerCase();
  const badgeClass = license === "premium" ? "bg-amber-600 text-white" : "bg-emerald-600 text-white";

  return (
    <div className="relative mx-auto group">
      <span className={`absolute top-2 left-2 z-10 text-xs px-2.5 py-1 rounded-full font-semibold shadow ${badgeClass}`}>
        {license === "premium" ? "Premium" : "Free"}
      </span>
      <Image
        onClick={handleVectorCardClick}
        className="aspect-auto rounded-xl border border-[var(--color-border)] shadow-[var(--shadow-card)] cursor-pointer transition hover:shadow-[var(--shadow-card-hover)] hover:border-[var(--color-accent)]/50"
        alt={card.name}
        src={publicUrl ? publicUrl : process.env.NEXT_PUBLIC_PLACEHOLDER_URL!}
        width={400}
        height={400}
      />
    </div>
  );
};

export default memo(VectorCard);
