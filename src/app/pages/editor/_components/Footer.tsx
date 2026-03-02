import Link from "next/link";
import React, { memo } from "react";
import { MdFacebook } from "react-icons/md";
import { FaXTwitter } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa";
import Image from "next/image";
import FooterBtnLinkWrapper from "./FooterBtnLinkWrapper";

const Footer = () => {
  return (
    <div className={`bg-black  font-primary h-auto`}>
      <footer className=" container mx-auto">
        <div className="flex flex-col justify-center items-center py-8">
          <div className=" cursor-pointer">
            <Link href={"/"}>
              <Image
                alt=""
                className="hover:brightness-200"
                src="/logo.svg"
                width={40}
                height={50}
              />
            </Link>
          </div>
          <p className=" text-[14px] sm:text-[16px] md:text-[18px] lg:text-[20px] xl:text-[22px] 2xl:[text-24px] hover:brightness-200 text-nowrap font-poppins font-normal  text-white text-center py-8">
            There are three responses to a piece <br />
            of design - a yes, a no, and a WOW!
          </p>
        <FooterBtnLinkWrapper/>
          <div className="flex flex-row justify-center items-center py-2 sm:py-4">
            <Link href={"/"} className=" cursor-pointer">
              <div className="rounded-full p-2 m-1 ">
                <MdFacebook color="#FFFFFF" size={35} />
              </div>
            </Link>
            <Link href={"/"} className=" cursor-pointer">
              <div className="rounded-full p-3 m-1 ">
                <FaXTwitter color="#FFFFFF" size={22} />
              </div>
            </Link>
            <Link href={"/"} className="cursor-pointer">
              <div className="rounded-full p-3 m-1 ">
                <FaInstagram color="#FFFFFF" size={25} />
              </div>
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default memo(Footer);
