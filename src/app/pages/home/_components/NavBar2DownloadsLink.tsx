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
        <Link
          href="/pages/user/downloads"
          className="text-white text-base font-medium hover:underline underline-offset-2 transition focus:outline-none focus:ring-2 focus:ring-white/50 rounded px-2 py-1"
        >
          My Downloads
        </Link>
      ) : (
        <DownloadNavBarLinkLoginAlertBtn />
      )}
    </li>
  );
};
export default memo(NavBar2DownloadsLink);


