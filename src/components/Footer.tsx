import Link from "next/link";
import React, { memo } from "react";
import { MdFacebook } from "react-icons/md";
import { FaXTwitter } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa";
import Image from "next/image";
import FooterBtnLinkWrapper from "./FooterBtnLinkWrapper";

const Footer = () => {
  return (
    <div className="bg-[var(--color-primary)] font-[family-name:var(--font-open-sans)] h-auto">
      <footer className="container mx-auto">
        <div className="flex flex-col justify-center items-center py-10 md:py-12">
          <Link href={"/"} className="cursor-pointer transition opacity-90 hover:opacity-100">
            <Image
              alt="V-Stocks logo"
              className="brightness-0 invert"
              src="/logo.svg"
              width={40}
              height={50}
            />
          </Link>
          <p className="text-[var(--color-text-on-primary)] text-sm sm:text-base md:text-lg lg:text-xl text-center py-6 md:py-8 max-w-md leading-relaxed">
            There are three responses to a piece of design — a yes, a no, and a WOW!
          </p>
          <FooterBtnLinkWrapper />
          <div className="flex flex-row justify-center items-center gap-2 pt-4 md:pt-6">
            <Link href={"/"} className="rounded-full p-2.5 transition opacity-90 hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-white/50">
              <MdFacebook color="#FFFFFF" size={28} />
            </Link>
            <Link href={"/"} className="rounded-full p-2.5 transition opacity-90 hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-white/50">
              <FaXTwitter color="#FFFFFF" size={22} />
            </Link>
            <Link href={"/"} className="rounded-full p-2.5 transition opacity-90 hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-white/50">
              <FaInstagram color="#FFFFFF" size={24} />
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default memo(Footer);
