/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";
import { memo } from "react"
import GoldStar from "./GoldStar";
import Image from "next/image";
import { nanoid } from "nanoid";
const  ClientCard=({name,star,review,picture}:{name:string,star:number,review:string,picture:string})=>{
  
  return (
    <article className="border-2 border-[var(--color-primary)] font-[family-name:var(--font-open-sans)] min-w-[280px] max-w-[340px] rounded-2xl py-6 px-5 sm:py-8 sm:px-6 bg-white shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-hover)] transition-shadow">
      <div className="flex flex-col gap-4 items-center">
        <div className="flex items-center justify-center">
          <Image className="rounded-full object-cover w-24 h-24 sm:w-28 sm:h-28" alt="" width={112} height={112} src={picture} />
        </div>
        <div className="flex flex-col gap-3 items-center text-center">
          <h3 className="font-semibold text-[var(--color-text-heading)] text-sm sm:text-base">{name}</h3>
          <div className="grid grid-cols-5 gap-1 items-center justify-center">
            <GoldStar key={nanoid().toString()} />
            <GoldStar key={nanoid().toString()} />
            <GoldStar key={nanoid().toString()} />
            <GoldStar key={nanoid().toString()} />
            <GoldStar key={nanoid().toString()} />
          </div>
          <p className="text-[var(--color-text-primary)] text-xs sm:text-sm font-normal leading-relaxed">{review}</p>
        </div>
      </div>
    </article>
  );
}

export default memo(ClientCard);