import { memo } from "react";
import NavBar  from "./NavBar";
import HomeSearchBar from "./HomeSearchBar";
import Banner from "./Banner";
const Header = () => {
  return (
    <header className="bg-transparent relative font-[family-name:var(--font-open-sans)]">
      <Banner />
      <div className="absolute inset-0 top-0 mx-4 sm:mx-8 md:mx-12 lg:mx-16 pt-6 lg:pt-12">
        <NavBar />
        <HomeSearchBar />
      </div>
    </header>
  );
};

export default memo(Header);
