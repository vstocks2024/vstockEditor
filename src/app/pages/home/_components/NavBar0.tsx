import { memo } from "react";
import Link from "next/link";
import Image from "next/image";
import { IoReorderThree } from "react-icons/io5";
import NavBarLoginButton0 from "./NavBarLoginButton0";
import SheetBar from "./SheetBar";

const NavBar0 = () => {
  return (
    <div className="flex flex-row items-center justify-center w-full sm:hidden">
      <nav className="flex flex-row items-center justify-between w-full" aria-label="Mobile navigation">
        <ul className="list-none flex flex-row justify-between items-center w-full gap-3">
          <li>
            <SheetBar>
              <button type="button" className="p-1 rounded-md text-white hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/50" aria-label="Open menu">
                <IoReorderThree fill="white" size={28} />
              </button>
            </SheetBar>
          </li>
          <li>
            <Link href={"/pages/home"} prefetch className="block">
              <Image alt="V-Stocks logo" src={"/logo/vstocks2.png"} width={90} height={54} className="h-9 w-auto" />
            </Link>
          </li>
          <li>
            <NavBarLoginButton0 />
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default memo(NavBar0);
