"use client";
import { memo } from "react";
import TemplatesMenu from "./TemplatesMenu";
import useTemplateMenu from "@/context/useTemplateMenu";
import VectorsCategoryList from "./VectorsCategoryList";
import TemplateDivSeperator from "./TemplateDivSeperator";
// import IllustrationsCategoryList from "./IllustrationsCategoryList";
import VideosCategoryList from "./VideosCategoryList";

const TemplatesList = () => {
  const { openTemplateMenu } = useTemplateMenu();
  return (
    <div className="absolute z-20 w-[600px] h-auto bg-white top-[100%] -left-[150%] border  border-gray-300 rounded-[10px]">
      <div className="grid grid-cols-[130px_1px_1fr] p-5">
        <TemplatesMenu />
        <TemplateDivSeperator />
        {openTemplateMenu.vectors && <VectorsCategoryList />}
        {openTemplateMenu.videos && <VideosCategoryList />}
        {/* {openTemplateMenu.illustartions && <IllustrationsCategoryList />} */}
      </div>
    </div>
  );
};

export default memo(TemplatesList);
