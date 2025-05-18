import React, { memo, ReactNode } from 'react';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/main-sheet";


import Image from 'next/image';
import Link from 'next/link';
import TemplateAccordionListItem from './TemplateAccordionListItem';

const SheetBar=({children}:{children:ReactNode})=> {
  return ( <Sheet>
  <SheetTrigger asChild>
    {children}
  </SheetTrigger>
  <SheetContent className="bg-white w-[320px] sm:w-[540px]  border-none font-primary" side={"left"}>
    <SheetHeader>
      <SheetTitle><div className='bg-[#2E67DD] w-full p-6'>
             <Image
                        alt="logo"
                        src={"/logo/vstocks2.png"}
                        width={125}
                        height={75}
                      />
        </div></SheetTitle>
      <SheetDescription>
      </SheetDescription>
    </SheetHeader>
    <ul className='mt-5 flex flex-col items-center justify-start w-full'>
      <li className='hover:bg-[#2E67DD]  font-normal px-4 py-2 text-[16px] hover:text-white cursor-pointer w-full'><Link href={"/pages/home"}>Home</Link></li>
      <li className="w-full">
  <TemplateAccordionListItem />
      </li>
      <li className='hover:bg-[#2E67DD]  font-normal px-4 py-2 text-[16px] hover:text-white cursor-pointer w-full'><Link href={"/pages/user/projects"}>My Projects</Link></li>
      <li className='hover:bg-[#2E67DD]  font-normal px-4 py-2 text-[16px] hover:text-white cursor-pointer w-full'><Link href={"/pages/premium"}>Premium</Link></li>
    </ul>
  </SheetContent>
</Sheet>)
}

export default memo(SheetBar);