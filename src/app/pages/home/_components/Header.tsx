import { memo } from "react";
import NavBar  from "./NavBar";
import HomeSearchBar from "./HomeSearchBar";
import Banner from "./Banner";
const Header = () => {
  return (
    <>
      <header className={`bg-none relative font-primary`}>
        <Banner/>
        <div className=" absolute  inset-0 top-0  mx-[10px] sm:mx-[50px] md:mx-[80px] pt-[30px] lg:mx-[120px] lg:pt-[60px]">
          <NavBar/>
          <HomeSearchBar/>
          </div>
      </header>
    </>
  );
};

export default memo(Header);
