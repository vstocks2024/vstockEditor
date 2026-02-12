import React, { memo } from "react";
import FooterBtnLink from "./FooterBtnLink";

const FooterBtnLinkWrapper = () => {
  return (
    <nav className="flex flex-col md:flex-row items-center gap-4 md:gap-6 lg:gap-8 py-4 text-[var(--color-text-on-primary)] font-medium">
      <FooterBtnLink name={"Privacy Policy"} />
      <FooterBtnLink name={"Contact Us"} />
      <FooterBtnLink name={"Terms and conditions"} />
      <FooterBtnLink name={"About"} />
      <FooterBtnLink name={"FAQs"} />
    </nav>
  );
};

export default memo(FooterBtnLinkWrapper);
