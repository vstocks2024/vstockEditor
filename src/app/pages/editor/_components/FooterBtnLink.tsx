import Link from 'next/link'
import React, { memo } from 'react'

const FooterBtnLink=({name}:{name:string})=>{
  return (<Link href={"/pages/home"} className="font-primary text-[12px] sm:text-[12px] md:text-[14px] lg:-text-[16px] xl:text-[18px] 2xl:[text-20px]  hover:font-bold hover:transition-all duration-100 hover:brightness-200 cursor-pointer  ">
              {name}
            </Link>)
}

export default memo(FooterBtnLink);