"use client";
import { createContext, useContext, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import supabase from "@/utils/supabase/supabaseBrowserClient";

const VectorsDownloadedDataContext = createContext();

export const VectorsDownloadedDataProvider = ({ children }) => {
  const [vectors, setVectors] = useState([]);
  const searchParams = useSearchParams();
  const sp = new URLSearchParams(searchParams);
  const [totalPages, setTotalPages] = useState(0);
  const pageLimit = 10;

  async function getVectorsDownloadedData() {
    try {
      const page = Number(searchParams.get("page") ?? 1);
      const {
        data: { user },
      } = await supabase.auth.getUser();
      const type = searchParams.get("type") ?? undefined;
      if (type === "vectors") {
        const { data, error } = await supabase
          .from("user_vector_download")
          .select("vector_id")
          .eq("user_id", user.id)
          .range((page - 1) * pageLimit, page * pageLimit - 1);
        if (error) throw new Error(error.message);
        else {
          const vectorIds = data.map((item) => item.vector_id);
          const { data: vectorsData, error } = await supabase
            .from("vector_files_view")
            .select("*")
            .in("vector_id", vectorIds);
          if (error) throw new Error(error.message);
          else {
            setVectors(vectorsData);
          }
        }
      } else if (type === "videos") {
        setVectors([]);
      }
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  async function getTotalPages() {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      const type = searchParams.get("type") ?? undefined;
      if (type === "vectors") {
        const { count, error } = await supabase
          .from("user_vector_download")
          .select("*", { count: "exact" })
          .eq("user_id", user.id);
        if (error) throw new Error(error.message);
        else {
          setTotalPages(Math.ceil(Number(count) / pageLimit));
        }
      } else if (type === "videos") {
        setTotalPages(0);
      }
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    getTotalPages();
    getVectorsDownloadedData();
  }, [searchParams]);
  return (
    <VectorsDownloadedDataContext.Provider
      value={{ vectors, setVectors, totalPages }}
    >
      {children}
    </VectorsDownloadedDataContext.Provider>
  );
};

export default function useVectorsDownloadedData() {
  return useContext(VectorsDownloadedDataContext);
}
