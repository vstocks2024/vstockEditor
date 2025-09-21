import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";


import React, { memo } from 'react'
import TemplateAccordionListMenuItem from "./TemplateAccordionListMenuItem";
import VectorsMenuItemContent from "./VectorsMenuItemContent";
import VideosMenuItemContent from "./VideosMenuItemContent";

const TemplateAccordionListItem=()=>{
  return (
          <Accordion className='w-full' type="single" collapsible>
  <AccordionItem value="item-1">
    <AccordionTrigger className='hover:bg-[#2E67DD]   font-normal px-4 py-2 text-[16px] hover:text-white cursor-pointer w-full'>Templates</AccordionTrigger>
    <AccordionContent>
        <TemplateAccordionListMenuItem name="Vectors" ><VectorsMenuItemContent/></TemplateAccordionListMenuItem>
        <TemplateAccordionListMenuItem name="Videos" ><VideosMenuItemContent/></TemplateAccordionListMenuItem>
        {/* <TemplateAccordionListMenuItem name="Illustrations" ><></></TemplateAccordionListMenuItem>   */}
    </AccordionContent>
  </AccordionItem>
</Accordion>

  )
}

export default memo(TemplateAccordionListItem)