import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import React, { memo } from "react";

const TemplateAccordionListMenuItem = ({
  name,
  children,
}: {
  name: string;
  children: React.ReactNode;
}) => {
  return (
    <Accordion className="w-full border-0" type="single" collapsible>
      <AccordionItem value={name.toLowerCase()} className="border-0">
        <AccordionTrigger className="font-medium pl-6 pr-4 py-2.5 text-sm text-[var(--color-text-primary)] hover:bg-[var(--color-bg-muted)] hover:text-[var(--color-primary)] rounded-md transition-colors duration-200">
          {name}
        </AccordionTrigger>
        <AccordionContent className="w-full pl-6 pr-4 pb-2 overflow-y-auto overflow-x-hidden">
          {children}
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
};

export default memo(TemplateAccordionListMenuItem);


