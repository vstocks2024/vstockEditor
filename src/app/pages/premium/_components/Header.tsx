import { memo } from "react";
import NavBar2 from "../../home/_components/NavBar2";
import NavBar1 from "../../home/_components/NavBar1";
import NavBar0 from "../../home/_components/NavBar0";

const Header = () => {
  return (
    <div className="bg-[var(--color-primary)] relative font-[family-name:var(--font-open-sans)] shadow-sm">
      <header className="mx-4 sm:mx-6 md:mx-8 lg:mx-12 xl:mx-16 pb-4 sm:pb-6 lg:pb-10 pt-6 sm:pt-8 lg:pt-12">
        <NavBar0 />
        <NavBar1 />
        <NavBar2 />
      </header>
    </div>
  );
};

export default memo(Header);
