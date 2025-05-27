import { memo } from "react";
import NavBar from "../../home/_components/NavBar";

const Header = () => {
  return (<header className={`bg-[#2E67DD] relative font-primary`}>
        <div className="mx-[10px] sm:mx-[50px] md:mx-[80px] pb-[20px]  lg:pb-[40px] pt-[30px] lg:mx-[120px] lg:pt-[60px]">
          <NavBar/>
        </div>
      </header>);
};

export default memo(Header);
