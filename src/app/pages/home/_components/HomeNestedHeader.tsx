import { memo } from "react";
import TabLabelSearchBreadCrumbs from "./TabLabelSearchBreadCrumbs";
import NavBar from "./NavBar";


const HomeNestedHeader = () => {
  return (
    <header className={`bg-[#2E67DD]  font-primary `}>
      <div className="lg:mx-[120px] lg:pt-[60px] lg:pb-[10px] mx-[20px] sm:mx-[40px] pt-[30px] pb-[10px] flex flex-col items-center justify-between">
         <NavBar/>
        <TabLabelSearchBreadCrumbs />
        </div>
      </header>
  );
};

export default memo(HomeNestedHeader);
