import React, { memo } from "react";
import FooterBtnLink from "./FooterBtnLink";

const FooterBtnLinkWrapper = () => {
  return (
    <div className="font-normal py-2 sm:py-4 text-white flex flex-col md:flex-row items-center  space-y-4 md:space-y-0  sm:font-medium  md:space-x-6 lg:space-x-12 justify-between">
      <FooterBtnLink name={"Privacy Policy"} />
      <FooterBtnLink name={"Contact Us"} />
      <FooterBtnLink name={"Terms and conditions"} />
      <FooterBtnLink name={"About"} />
      <FooterBtnLink name={"FAQs"} />
    </div>
  );
};

export default memo(FooterBtnLinkWrapper);
