"use client";
import { memo } from "react";
import TemplatesMenu from "./TemplatesMenu";
import useTemplateMenu from "@/context/useTemplateMenu";
import VectorsCategoryList from "./VectorsCategoryList";
import TemplateDivSeperator from "./TemplateDivSeperator";
import VideosCategoryList from "./VideosCategoryList";

const TemplatesList = () => {
  const { openTemplateMenu } = useTemplateMenu();
  return (
    <div
      className="absolute left-0 top-full mt-0 min-w-[520px] w-max max-w-[600px] bg-white rounded-xl border border-[var(--color-border)] shadow-[var(--shadow-card-hover)] overflow-hidden animate-in fade-in-0 zoom-in-95 duration-200"
      role="menu"
      aria-label="Templates menu"
    >
      <div className="grid grid-cols-[140px_1px_1fr] min-h-[280px]">
        <TemplatesMenu />
        <TemplateDivSeperator />
        <div className="p-5 overflow-auto">
          {openTemplateMenu.vectors && (
            <div className="animate-in fade-in-50 duration-150">
              <VectorsCategoryList />
            </div>
          )}
          {openTemplateMenu.videos && (
            <div className="animate-in fade-in-50 duration-150">
              <VideosCategoryList />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default memo(TemplatesList);
