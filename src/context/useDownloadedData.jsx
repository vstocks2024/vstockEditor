import { createContext, useContext } from "react";
import supabase from "@/utils/supabase/supabaseBrowserClient";
const DownloadedDataContext = createContext();

export function DownloadedDataProvider({ children }) {
  return (
    <DownloadedDataContext.Provider>{children}</DownloadedDataContext.Provider>
  );
}

export default function useDownloadedData() {
  return useContext(DonwloadedDataContext);
}
