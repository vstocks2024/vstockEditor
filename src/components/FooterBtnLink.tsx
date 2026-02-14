import Link from "next/link";
import React from "react";

const FooterBtnLink = ({ name }: { name: string }) => {
  const routes: Record<string, string> = {
    "Privacy Policy": "/pages/privacy-policy",
    "Contact Us": "/pages/contact-us",
    "Terms and conditions": "/pages/terms-and-conditions",
    About: "/pages/about",
    FAQs: "/pages/faqs",
  };

  const href = routes[name] || "/pages/home";

  return (
    <Link
      href={href}
      className="font-[family-name:var(--font-open-sans)] text-sm md:text-base text-[var(--color-text-on-primary)] hover:underline underline-offset-2 transition cursor-pointer focus:outline-none focus:ring-2 focus:ring-white/50 focus:ring-offset-2 focus:ring-offset-[var(--color-primary)] rounded"
    >
      {name}
    </Link>
  );
};

export default FooterBtnLink;