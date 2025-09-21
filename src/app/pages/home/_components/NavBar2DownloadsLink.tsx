"use client";
import useLoggedInAdmin from "@/context/useLoggedInAdmin";
import useLoggedInUser from "@/context/useLoggedInUser";
import Link from "next/link";
import { memo } from "react";
import DownloadNavBarLinkLoginAlertBtn from "./DownloadNavBarLinkLoginAlertBtn";

const NavBar2DownloadsLink = () => {
  const { loggedInUser } = useLoggedInUser();
  const { loggedInAdmin } = useLoggedInAdmin();

  return (
    <li>
      {(loggedInUser && !loggedInAdmin) || (!loggedInUser && loggedInAdmin) ? (
        <Link href={"/pages/user/downloads"}>My Downloads</Link>
      ) : (
        < DownloadNavBarLinkLoginAlertBtn/>
      )}
    </li>
  );
};
export default memo(NavBar2DownloadsLink);


