import { memo } from "react";
import Link from "next/link";
import Image from "next/image";
import { IoReorderThree } from "react-icons/io5";
import NavBarLoginButton1 from "./NavBarLoginButton1";
import SheetBar from "./SheetBar";


const NavBar1 = () => {
  return (
    <div className="sm:flex sm:flex-row items-center justify-center w-full hidden xl:hidden">
      <nav className="flex flex-row items-center justify-between w-full" aria-label="Tablet navigation">
        <ul className="list-none flex flex-row justify-between items-center w-full gap-4">
          <li>
            <SheetBar>
              <button type="button" className="p-2 rounded-md text-white hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/50" aria-label="Open menu">
                <IoReorderThree color="white" size={32} />
              </button>
            </SheetBar>
          </li>
          <li>
            <Link href={"/pages/home"}>
              <Image alt="V-Stocks logo" src={"/logo/vstocks2.png"} width={120} height={72} className="h-12 w-auto" />
            </Link>
          </li>
          <li>
            <NavBarLoginButton1 />
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default memo(NavBar1);
