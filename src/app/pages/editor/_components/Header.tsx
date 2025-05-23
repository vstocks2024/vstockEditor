import { memo } from "react";
import NavBar0 from "../../home/_components/NavBar0";
import NavBar1 from "../../home/_components/NavBar1";
import NavBar2 from "../../home/_components/NavBar2";

const Header = () => {
  return (
    <>
      <div className={`bg-black relative font-primary`}>
        <header className="mx-[10px] sm:mx-[50px] md:mx-[80px] pt-[30px] lg:mx-[120px] lg:pt-[60px]">
          <NavBar0/>
          <NavBar1/>
          <NavBar2/>
        </header>
      </div>
    </>
  );
};

export default memo(Header);