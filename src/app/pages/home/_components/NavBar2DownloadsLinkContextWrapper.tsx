import { memo } from "react";
import { LoggedInUserContextProvider } from "@/context/useLoggedInUser";
import { LoggedInAdminContextProvider } from "@/context/useLoggedInAdmin";
import NavBar2DownloadsLink from "./NavBar2DownloadsLink";


const NavBar2DownloadsLinkContextWrapper = () => {
  return (
    <LoggedInAdminContextProvider>
      <LoggedInUserContextProvider>
        <NavBar2DownloadsLink/>
      </LoggedInUserContextProvider>
    </LoggedInAdminContextProvider>
  );
};

export default memo(NavBar2DownloadsLinkContextWrapper);

