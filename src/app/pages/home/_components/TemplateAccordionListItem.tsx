import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import React, { memo } from "react";
import TemplateAccordionListMenuItem from "./TemplateAccordionListMenuItem";
import VectorsMenuItemContent from "./VectorsMenuItemContent";
import VideosMenuItemContent from "./VideosMenuItemContent";

const TemplateAccordionListItem = () => {
  return (
    <Accordion className="w-full border-0" type="single" collapsible>
      <AccordionItem value="templates" className="border-0">
        <AccordionTrigger className="hover:bg-[var(--color-primary)] font-medium px-4 py-3 text-base text-[var(--color-text-primary)] hover:text-white rounded-md transition-colors duration-200 [&[data-state=open]]:bg-[var(--color-primary)] [&[data-state=open]]:text-white">
          Templates
        </AccordionTrigger>
        <AccordionContent className="pb-0 pt-1">
          <TemplateAccordionListMenuItem name="Vectors">
            <VectorsMenuItemContent />
          </TemplateAccordionListMenuItem>
          <TemplateAccordionListMenuItem name="Videos">
            <VideosMenuItemContent />
          </TemplateAccordionListMenuItem>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
};

export default memo(TemplateAccordionListItem);