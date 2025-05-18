import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";


import React, { memo } from 'react'

const TemplateAccordionListMenuItem=({name,children}:{name:string,children:React.ReactNode })=>{
  return (
          <Accordion className='w-full' type="single" collapsible>
  <AccordionItem value="item-1">
    <AccordionTrigger className='font-normal pl-6 pr-4 py-2 text-[14px] cursor-pointer'>{name}</AccordionTrigger>
    <AccordionContent className="w-full pl-6 pr-4 overflow-y-auto overflow-x-hidden">
      {children}
    </AccordionContent>
  </AccordionItem>
</Accordion>

  )
}

export default memo(TemplateAccordionListMenuItem)


