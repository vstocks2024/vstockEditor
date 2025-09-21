import { memo } from "react";
import Link from "next/link";
import Image from "next/image";
import TemplatesListItem from "./TemplatesListItem";
import NavBarLoginButton2 from "./NavBarLoginButton2";
// import NavBar2ProjectsLinkContextWrapper from "./NavBar2ProjectsLinkContextWrapper";
import NavBar2DownloadsLinkContextWrapper from "./NavBar2DownloadsLinkContextWrapper";



const NavBar2 = () => {
  return (
    <div className=" hidden xl:flex xl:flex-row items-center justify-center w-full">
      <nav className=" xl:flex xl:flex-row xl:items-center max-w-[1440px] xl:justify-center xl:w-full">
        <ul className="list-none text-[20px] text-white flex flex-row justify-between items-center w-full ">
          <li className="flex flex-col items-start justify-start mb-3">
            <Link href={"/pages/home"} prefetch={true}>
              <Image
                alt="logo"
                src={"/logo/vstocks2.png"}
                width={125}
                height={75}
              />
            </Link>
          </li>
          <li>
            <Link href={"/pages/home"} prefetch={true}>Home</Link>
          </li>
          <TemplatesListItem />
          {/* <NavBar2ProjectsLinkContextWrapper/>           */}
          <NavBar2DownloadsLinkContextWrapper/>
          <li>
            <Link href={"/pages/premium"} prefetch={true}>Premium</Link>
          </li>
          <NavBarLoginButton2 />
        </ul>
      </nav>
    </div>
  );
};

export default memo(NavBar2);
