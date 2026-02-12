import { memo } from "react";
import Link from "next/link";
import Image from "next/image";
import TemplatesListItem from "./TemplatesListItem";
import NavBarLoginButton2 from "./NavBarLoginButton2";
// import NavBar2ProjectsLinkContextWrapper from "./NavBar2ProjectsLinkContextWrapper";
import NavBar2DownloadsLinkContextWrapper from "./NavBar2DownloadsLinkContextWrapper";



const NavBar2 = () => {
  return (
    <div className="hidden xl:flex xl:flex-row items-center justify-center w-full">
      <nav className="xl:flex xl:flex-row xl:items-center max-w-[1440px] xl:justify-between xl:w-full" aria-label="Desktop navigation">
        <ul className="list-none flex flex-row items-center gap-8 w-full">
          <li>
            <Link href={"/pages/home"} prefetch={true} className="shrink-0">
              <Image alt="V-Stocks logo" src={"/logo/vstocks2.png"} width={120} height={72} className="h-12 w-auto" />
            </Link>
          </li>
          <li>
            <Link href={"/pages/home"} prefetch={true} className="text-white text-base font-medium hover:underline underline-offset-2 transition focus:outline-none focus:ring-2 focus:ring-white/50 rounded px-2 py-1">
              Home
            </Link>
          </li>
          <TemplatesListItem />
          <NavBar2DownloadsLinkContextWrapper />
          <li>
            <Link href={"/pages/premium"} prefetch={true} className="text-white text-base font-medium hover:underline underline-offset-2 transition focus:outline-none focus:ring-2 focus:ring-white/50 rounded px-2 py-1">
              Premium
            </Link>
          </li>
          <li className="ml-auto">
            <NavBarLoginButton2 />
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default memo(NavBar2);
