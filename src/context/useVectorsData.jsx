"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { useParams, useSearchParams } from "next/navigation";
import _ from "lodash";
import supabase from "@/utils/supabase/supabaseBrowserClient";
const VectorsDataContext = createContext();

export const VectorsDataContextProvider = ({ children }) => {
  const [vectors, setVectors] = useState([]);
  const [loading, setLoading] = useState(true);
  const searchParams = useSearchParams();
  const sp = new URLSearchParams(searchParams);
  const params = useParams();
  const [totalPages, setTotalPages] = useState(0);
  const pageLimit = 30;

  async function getVectorsData() {
    try {
      setLoading(true);
      const page = Number(searchParams.get("page") ?? 1);
      if (params.name === undefined || null || "") {
        const license = searchParams.get("license") ?? undefined;
        const orientation = searchParams.get("orientation") ?? undefined;
        const sort = searchParams.get("sort") ?? undefined;
        //case-1
        if (
          (license === undefined || null || "") &&
          (orientation === undefined || null || "") &&
          (sort === undefined || null || "")
        ) {
          const { data, error } = await supabase
            .from("vector_files_view")
            .select("*")
            .range((page - 1) * pageLimit, page * pageLimit - 1);
          if (error) throw new Error(error.message);
          else {
            console.log(data);
            console.log(_.chunk(data, 1));
            setVectors(data);
          }
        } 
        //case-2
        else if (
          (license !== undefined || null || "") &&
          (orientation === undefined || null || "") &&
          (sort === undefined || null || "")
        ) {
          const { data, error } = await supabase
            .from("vector_files_view")
            .select("*")
            .eq("license", license)
            .range((page - 1) * pageLimit, page * pageLimit - 1);
          if (error) throw new Error(error.message);
          else {
            console.log(data);
            setVectors(data);
          }
        }
        //case-3 
        else if (
          (license === undefined || null || "") &&
          (orientation !== undefined || null || "") && 
          (sort === undefined || null || "")
        ) {
          const { data, error } = await supabase
            .from("vector_files_view")
            .select("*")
            .eq("orientation", orientation)
            .range((page - 1) * pageLimit, page * pageLimit - 1);
          if (error) throw new Error(error.message);
          else {
            console.log(data);
            setVectors(data);
          }
        } 
        // case-4
        else if (
          (license === undefined || null || "") &&
          (orientation === undefined || null || "") && 
          (sort !== undefined || null || "")
        ) {
            // case-1
          if (sort === "asc") {
          const { data, error } = await supabase
            .from("vector_files_view")
            .select("*")
            .order("name", { ascending: true })
            .range((page - 1) * pageLimit, page * pageLimit - 1);
          if (error) throw new Error(error.message);
          else {
            console.log(data);
            setVectors(data);
          }
        }
        // case-2
        else if (sort === "desc") {
          const { data, error } = await supabase
            .from("vector_files_view")
            .select("*")
            .order("name", { ascending:false})
            .range((page - 1) * pageLimit, page * pageLimit - 1);
          if (error) throw new Error(error.message);
          else {
            console.log(data);
            setVectors(data);
          }
        }
        //case-3
        else if (sort === "newest") {
          const { data, error } = await supabase
            .from("vector_files_view")
            .select("*")
            .order("created_at", { ascending: false })
            .range((page - 1) * pageLimit, page * pageLimit - 1);
          if (error) throw new Error(error.message);
          else {
            console.log(data);
            setVectors(data);
          }
        }
        //case-4
        else if (sort === "oldest") {
          const { data, error } = await supabase
            .from("vector_files_view")
            .select("*")
            .order("created_at", { ascending: true })
            .range((page - 1) * pageLimit, page * pageLimit - 1);
          if (error) throw new Error(error.message);
          else {
            console.log(data);
            setVectors(data);
          }
        }
        //case-5
        else if (sort === "popular") {
          const { data, error } = await supabase
            .from("vector_files_view")
            .select("*")
            .order("likes", { ascending: false })
            .range((page - 1) * pageLimit, page * pageLimit - 1);
          if (error) throw new Error(error.message);
          else {
            console.log(data);
            setVectors(data);
          }
        }
      }
        
       //case-5
       else if (
          (license !== undefined || null || "") &&
          (orientation !== undefined || null || "") &&
          (sort === undefined || null || "")
        ) {
          const { data, error } = await supabase
            .from("vector_files_view")
            .select("*")
            .eq("license", license)
            .eq("orientation", orientation)
            .range((page - 1) * pageLimit, page * pageLimit - 1);
          if (error) throw new Error(error.message);
          else {
            console.log(data);
            setVectors(data);
          }
        }

        //case-6
        else if (
          (license !== undefined || null || "") &&
          (orientation === undefined || null || "") &&
          (sort !== undefined || null || "")
        ) {
          // case-1
          if (sort === "asc") {
            const { data, error } = await supabase
              .from("vector_files_view")
              .select("*")
              .eq("license", license)
              .order("name", { ascending: true })
              .range((page - 1) * pageLimit, page * pageLimit - 1);
            if (error) throw new Error(error.message);
            else {
              console.log(data);
              setVectors(data);
            }
          }
          // case-2
          else if (sort === "desc") {
            const { data, error } = await supabase
              .from("vector_files_view")
              .select("*")
              .eq("license", license)
              .order("name", { ascending: false })
              .range((page - 1) * pageLimit, page * pageLimit - 1);
            if (error) throw new Error(error.message);
            else {
              console.log(data);
              setVectors(data);
            }
          }
          //case-3
          else if (sort === "newest") {
            const { data, error } = await supabase
              .from("vector_files_view")
              .select("*")
              .eq("license", license)
              .order("created_at", { ascending: false })
              .range((page - 1) * pageLimit, page * pageLimit - 1);
            if (error) throw new Error(error.message);
            else {
              console.log(data);
              setVectors(data);
            }
          }
          //case-4
          else if (sort === "oldest") {
            const { data, error } = await supabase
              .from("vector_files_view")
              .select("*")
              .eq("license", license)
              .order("created_at", { ascending: true })
              .range((page - 1) * pageLimit, page * pageLimit - 1);
            if (error) throw new Error(error.message);
            else {
              console.log(data);
              setVectors(data);
            }
          }
          //case-5
          else if (sort === "popular") {
            const { data, error } = await supabase
              .from("vector_files_view")
              .select("*")
              .eq("license", license)
              .order("likes", { ascending: false })
              .range((page - 1) * pageLimit, page * pageLimit - 1);
            if (error) throw new Error(error.message);
            else {
              console.log(data);
              setVectors(data);
            }
          }
}


        //case-7
        else if (
          (license == undefined || null || "") &&
          (orientation !== undefined || null || "") &&
          (sort !== undefined || null || "")
        ) {
          // case-1
          if (sort === "asc") {
            const { data, error } = await supabase
              .from("vector_files_view")
              .select("*")
              .eq("orientation", orientation)
              .order("name", { ascending: true })
              .range((page - 1) * pageLimit, page * pageLimit - 1);
            if (error) throw new Error(error.message);
            else {
              console.log(data);
              setVectors(data);
            }
          }
          // case-2
          else if (sort === "desc") {
            const { data, error } = await supabase
              .from("vector_files_view")
              .select("*")
              .eq("orientation", orientation)
              .order("name", { ascending: false })
              .range((page - 1) * pageLimit, page * pageLimit - 1);
            if (error) throw new Error(error.message);
            else {
              console.log(data);
              setVectors(data);
            }
          }
          //case-3
          else if (sort === "newest") {
            const { data, error } = await supabase
              .from("vector_files_view")
              .select("*")
              .eq("orientation", orientation)
              .order("created_at", { ascending: false })
              .range((page - 1) * pageLimit, page * pageLimit - 1);
            if (error) throw new Error(error.message);
            else {
              console.log(data);
              setVectors(data);
            }
          }
          //case-4
          else if (sort === "oldest") {
            const { data, error } = await supabase
              .from("vector_files_view")
              .select("*")
              .eq("orientation", orientation)
              .order("created_at", { ascending: true })
              .range((page - 1) * pageLimit, page * pageLimit - 1);
            if (error) throw new Error(error.message);
            else {
              console.log(data);
              setVectors(data);
            }
          }
          //case-5
          else if (sort === "popular") {
            const { data, error } = await supabase
              .from("vector_files_view")
              .select("*")
              .eq("orientation", orientation)
              .order("likes", { ascending: false })
              .range((page - 1) * pageLimit, page * pageLimit - 1);
            if (error) throw new Error(error.message);
            else {
              console.log(data);
              setVectors(data);
            }
          }
}


        //case-8
        else if (
          (license == undefined || null || "") &&
          (orientation !== undefined || null || "") &&
          (sort !== undefined || null || "")
        ) {
          // case-1
          if (sort === "asc") {
            const { data, error } = await supabase
              .from("vector_files_view")
              .select("*")
              .eq("license", license)
              .eq("orientation", orientation)
              .order("name", { ascending: true })
              .range((page - 1) * pageLimit, page * pageLimit - 1);
            if (error) throw new Error(error.message);
            else {
              console.log(data);
              setVectors(data);
            }
          }
          // case-2
          else if (sort === "desc") {
            const { data, error } = await supabase
              .from("vector_files_view")
              .select("*")
              .eq("license", license)
              .eq("orientation", orientation)
              .order("name", { ascending: false })
              .range((page - 1) * pageLimit, page * pageLimit - 1);
            if (error) throw new Error(error.message);
            else {
              console.log(data);
              setVectors(data);
            }
          }
          //case-3
          else if (sort === "newest") {
            const { data, error } = await supabase
              .from("vector_files_view")
              .select("*")
              .eq("license", license)
              .eq("orientation", orientation)
              .order("created_at", { ascending: false })
              .range((page - 1) * pageLimit, page * pageLimit - 1);
            if (error) throw new Error(error.message);
            else {
              console.log(data);
              setVectors(data);
            }
          }
          //case-4
          else if (sort === "oldest") {
            const { data, error } = await supabase
              .from("vector_files_view")
              .select("*")
              .eq("license", license)
              .eq("orientation", orientation)
              .order("created_at", { ascending: true })
              .range((page - 1) * pageLimit, page * pageLimit - 1);
            if (error) throw new Error(error.message);
            else {
              console.log(data);
              setVectors(data);
            }
          }
          //case-5
          else if (sort === "popular") {
            const { data, error } = await supabase
              .from("vector_files_view")
              .select("*")
              .eq("license", license)
              .eq("orientation", orientation)
              .order("likes", { ascending: false })
              .range((page - 1) * pageLimit, page * pageLimit - 1);
            if (error) throw new Error(error.message);
            else {
              console.log(data);
              setVectors(data);
            }
          }
}
} else if (params.name !== undefined || null || "") {
        const { data: categoryData, error: categoryError } = await supabase
          .from("vector_category_view")
          .select("vector_id")
          .eq("category_name", `${decodeURIComponent(params.name)}`);
        if (categoryError) throw new Error(categoryError.message);
        else {
          const license = searchParams.get("license") ?? undefined;
          const orientation = searchParams.get("orientation") ?? undefined;
          const sort = searchParams.get("sort") ?? undefined;
          const vectorIds = categoryData.map((item) => item.vector_id);
          //case-1
          if (
            (license === undefined || null || "") &&
            (orientation === undefined || null || "") &&
            (sort === undefined || null || "")
          ) {
            const { data: filesData, error: filesError } = await supabase
              .from("vector_files_view")
              .select("*")
              .in("vector_id", vectorIds)
              .range((page - 1) * pageLimit, page * pageLimit - 1);
            if (filesError) throw new Error(filesError.message);
            else {
              console.log(filesData);
              setVectors(filesData);
            }
          } 
          //case-2
          else if (
            (license !== undefined || null || "") &&
            (orientation === undefined || null || "") &&
            (sort === undefined || null || "")
          ) {
            const { data: filesData, error: filesError } = await supabase
              .from("vector_files_view")
              .select("*")
              .in("vector_id", vectorIds)
              .eq("license", license)
              .range((page - 1) * pageLimit, page * pageLimit - 1);
            if (filesError) throw new Error(filesError.message);
            else {
              console.log(filesData);
              setVectors(filesData);
            }
          } 
          
          //case-3
          
          else if (
            (license === undefined || null || "") &&
            (orientation !== undefined || null || "") &&
            (sort === undefined || null || "")
          ) {
            const { data: filesData, error: filesError } = await supabase
              .from("vector_files_view")
              .select("*")
              .in("vector_id", vectorIds)
              .eq("orientation", orientation)
              .range((page - 1) * pageLimit, page * pageLimit - 1);
            if (filesError) throw new Error(filesError.message);
            else {
              console.log(filesData);
              setVectors(filesData);
            }
          } 
          
          //case-4
                    if (
            (license === undefined || null || "") &&
            (orientation === undefined || null || "") &&
            (sort !== undefined || null || "")
          ) {
          //case-1
          if (sort === "asc") {
            

            const { data: filesData, error: filesError } = await supabase
              .from("vector_files_view")
              .select("*")
              .in("vector_id", vectorIds)
              .order("name", { ascending: true })
              .range((page - 1) * pageLimit, page * pageLimit - 1);
            if (filesError) throw new Error(filesError.message);
            else {
              console.log(filesData);
              setVectors(filesData);
            }
          }
          //case-2  
          else if (sort === "desc") {
            const { data: filesData, error: filesError } = await supabase
              .from("vector_files_view")
              .select("*")
              .in("vector_id", vectorIds)
              .order("name", { ascending: false })
              .range((page - 1) * pageLimit, page * pageLimit - 1);
            if (filesError) throw new Error(filesError.message);
            else {
              console.log(filesData);
              setVectors(filesData);
            }
          }

          //case-3
          else if (sort === "newest") {
            const { data: filesData, error: filesError } = await supabase
              .from("vector_files_view")
              .select("*")
              .in("vector_id", vectorIds)
              .order("created_at", { ascending: false })
              .range((page - 1) * pageLimit, page * pageLimit - 1);
            if (filesError) throw new Error(filesError.message);
            else {
              console.log(filesData);
              setVectors(filesData);
            }
          }
          
          //case-4
          else if (sort === "oldest") {
            const { data: filesData, error: filesError } = await supabase
              .from("vector_files_view")
              .select("*")
              .in("vector_id", vectorIds)
              .order("created_at", { ascending: true })
              .range((page - 1) * pageLimit, page * pageLimit - 1);
            if (filesError) throw new Error(filesError.message);
            else {
              console.log(filesData);
              setVectors(filesData);
            }
          }

          //case-5
          else if (sort === "popular") {
            const { data: filesData, error: filesError } = await supabase
              .from("vector_files_view")
              .select("*")
              .in("vector_id", vectorIds)
              .order("likes", { ascending: false })
              .range((page - 1) * pageLimit, page * pageLimit - 1);
            if (filesError) throw new Error(filesError.message);
            else {
              console.log(filesData);
              setVectors(filesData);
            }
          }
}

          //case-5
          else if (
            (license !== undefined || null || "") &&
            (orientation !== undefined || null || "") &&
            (sort === undefined || null || "")
          ) {
            const { data: filesData, error: filesError } = await supabase
              .from("vector_files_view")
              .select("*")
              .in("vector_id", vectorIds)
              .eq("license", license)
              .eq("orientation", orientation)
              .range((page - 1) * pageLimit, page * pageLimit - 1);
            if (filesError) throw new Error(filesError.message);
            else {
              console.log(filesData);
              setVectors(filesData);
            }
          }
  
                     //case-6
          else if (
            (license !== undefined || null || "") &&
            (orientation == undefined || null || "") &&
            (sort !== undefined || null || "")
          ) {
            
            // case-1
            if (sort === "asc") {
            const { data: filesData, error: filesError } = await supabase
              .from("vector_files_view")
              .select("*")
              .in("vector_id", vectorIds)
              .eq("license", license)
              .order("name", { ascending: true })
              .range((page - 1) * pageLimit, page * pageLimit - 1);
            if (filesError) throw new Error(filesError.message);
            else {
              console.log(filesData);
              setVectors(filesData);
            }
          }
          //case-2
          else if (sort === "desc") {
            const { data: filesData, error: filesError } = await supabase
              .from("vector_files_view")
              .select("*")
              .in("vector_id", vectorIds)
              .eq("license", license)
              .order("name", { ascending: false })
              .range((page - 1) * pageLimit, page * pageLimit - 1);
            if (filesError) throw new Error(filesError.message);
            else {
              console.log(filesData);
              setVectors(filesData);
            }
          }
          //case-3
          else if (sort === "newest") {
            const { data: filesData, error: filesError } = await supabase
              .from("vector_files_view")
              .select("*")
              .in("vector_id", vectorIds)
              .eq("license", license)
              .order("created_at", { ascending: false })
              .range((page - 1) * pageLimit, page * pageLimit - 1);
            if (filesError) throw new Error(filesError.message);
            else {
              console.log(filesData);
              setVectors(filesData);
            }
          }
          //case-4
          else if (sort === "oldest") {
            const { data: filesData, error: filesError } = await supabase
              .from("vector_files_view")
              .select("*")
              .in("vector_id", vectorIds)
              .eq("license", license)
              .order("created_at", { ascending: true })
              .range((page - 1) * pageLimit, page * pageLimit - 1);
            if (filesError) throw new Error(filesError.message);
            else {
              console.log(filesData);
              setVectors(filesData);
            }
          }
          //case-5
          else if (sort === "popular") {
            const { data: filesData, error: filesError } = await supabase
              .from("vector_files_view")
              .select("*")
              .in("vector_id", vectorIds)
              .eq("license", license)
              .order("likes", { ascending: false })
              .range((page - 1) * pageLimit, page * pageLimit - 1);
            if (filesError) throw new Error(filesError.message);
            else {
              console.log(filesData);
              setVectors(filesData);
            }
          }
        }
         
        //case-7
                 else if (
            (license === undefined || null || "") &&
            (orientation !== undefined || null || "") &&
            (sort !== undefined || null || "")
          ) {
            
            // case-1
            if (sort === "asc") {
            const { data: filesData, error: filesError } = await supabase
              .from("vector_files_view")
              .select("*")
              .in("vector_id", vectorIds)
              .eq("orientation", orientation)
              .order("name", { ascending: true })
              .range((page - 1) * pageLimit, page * pageLimit - 1);
            if (filesError) throw new Error(filesError.message);
            else {
              console.log(filesData);
              setVectors(filesData);
            }
          }
          //case-2
          else if (sort === "desc") {
            const { data: filesData, error: filesError } = await supabase
              .from("vector_files_view")
              .select("*")
              .in("vector_id", vectorIds)
              .eq("orientation", orientation)
              .order("name", { ascending: false })
              .range((page - 1) * pageLimit, page * pageLimit - 1);
            if (filesError) throw new Error(filesError.message);
            else {
              console.log(filesData);
              setVectors(filesData);
            }
          }
          //case-3
          else if (sort === "newest") {
            const { data: filesData, error: filesError } = await supabase
              .from("vector_files_view")
              .select("*")
              .in("vector_id", vectorIds)
              .eq("orientation", orientation)
              .order("created_at", { ascending: false })
              .range((page - 1) * pageLimit, page * pageLimit - 1);
            if (filesError) throw new Error(filesError.message);
            else {
              console.log(filesData);
              setVectors(filesData);
            }
          }
          //case-4
          else if (sort === "oldest") {
            const { data: filesData, error: filesError } = await supabase
              .from("vector_files_view")
              .select("*")
              .in("vector_id", vectorIds)
              .eq("orientation", orientation)
              .order("created_at", { ascending: true })
              .range((page - 1) * pageLimit, page * pageLimit - 1);
            if (filesError) throw new Error(filesError.message);
            else {
              console.log(filesData);
              setVectors(filesData);
            }
          }
          //case-5
          else if (sort === "popular") {
            const { data: filesData, error: filesError } = await supabase
              .from("vector_files_view")
              .select("*")
              .in("vector_id", vectorIds)
              .eq("orientation", orientation)
              .order("likes", { ascending: false })
              .range((page - 1) * pageLimit, page * pageLimit - 1);
            if (filesError) throw new Error(filesError.message);
            else {
              console.log(filesData);
              setVectors(filesData);
            }
          }
        }

   //case-8
                    else if (
            (license !== undefined || null || "") &&
            (orientation !== undefined || null || "") &&
            (sort !== undefined || null || "")
          ) {
            
            // case-1
            if (sort === "asc") {
            const { data: filesData, error: filesError } = await supabase
              .from("vector_files_view")
              .select("*")
              .in("vector_id", vectorIds)
              .eq("license", license)
              .eq("orientation", orientation)
              .order("name", { ascending: true })
              .range((page - 1) * pageLimit, page * pageLimit - 1);
            if (filesError) throw new Error(filesError.message);
            else {
              console.log(filesData);
              setVectors(filesData);
            }
          }
          //case-2
          else if (sort === "desc") {
            const { data: filesData, error: filesError } = await supabase
              .from("vector_files_view")
              .select("*")
              .in("vector_id", vectorIds)
              .eq("license", license)
              .eq("orientation", orientation)
              .order("name", { ascending: false })
              .range((page - 1) * pageLimit, page * pageLimit - 1);
            if (filesError) throw new Error(filesError.message);
            else {
              console.log(filesData);
              setVectors(filesData);
            }
          }
          //case-3
          else if (sort === "newest") {
            const { data: filesData, error: filesError } = await supabase
              .from("vector_files_view")
              .select("*")
              .in("vector_id", vectorIds)
              .eq("license", license)
              .eq("orientation", orientation)
              .order("created_at", { ascending: false })
              .range((page - 1) * pageLimit, page * pageLimit - 1);
            if (filesError) throw new Error(filesError.message);
            else {
              console.log(filesData);
              setVectors(filesData);
            }
          }
          //case-4
          else if (sort === "oldest") {
            const { data: filesData, error: filesError } = await supabase
              .from("vector_files_view")
              .select("*")
              .in("vector_id", vectorIds)
              .eq("license", license)
              .eq("orientation", orientation)
              .order("created_at", { ascending: true })
              .range((page - 1) * pageLimit, page * pageLimit - 1);
            if (filesError) throw new Error(filesError.message);
            else {
              console.log(filesData);
              setVectors(filesData);
            }
          }
          //case-5
          else if (sort === "popular") {
            const { data: filesData, error: filesError } = await supabase
              .from("vector_files_view")
              .select("*")
              .in("vector_id", vectorIds)
              .eq("license", license)
              .eq("orientation", orientation)
              .order("likes", { ascending: false })
              .range((page - 1) * pageLimit, page * pageLimit - 1);
            if (filesError) throw new Error(filesError.message);
            else {
              console.log(filesData);
              setVectors(filesData);
            }
          }
        }
        }
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  async function getTotalPages() {
    try {
      if (params.name === undefined || null || "") {
        const license = searchParams.get("license") ?? undefined;
        const orientation = searchParams.get("orientation") ?? undefined;
        if (
          (license === undefined || null || "") &&
          (orientation === undefined || null || "")
        ) {
          const { count, error } = await supabase
            .from("vector_files_view")
            .select("*", { count: "exact" });
          if (error) throw new Error(error.message);
          else {
            setTotalPages(Math.ceil(Number(count) / pageLimit));
          }
        } else if (
          (license !== undefined || null || "") &&
          (orientation === undefined || null || "")
        ) {
          const { count, error } = await supabase
            .from("vector_files_view")
            .select("*", { count: "exact" })
            .eq("license", license);
          if (error) throw new Error(error.message);
          else {
            setTotalPages(Math.ceil(Number(count) / pageLimit));
          }
        } else if (
          (license === undefined || null || "") &&
          (orientation !== undefined || null || "")
        ) {
          const { count, error } = await supabase
            .from("vector_files_view")
            .select("*", { count: "exact" })
            .eq("orientation", orientation);
          if (error) throw new Error(error.message);
          else {
            setTotalPages(Math.ceil(Number(count) / pageLimit));
          }
        } else if (
          (license !== undefined || null || "") &&
          (orientation !== undefined || null || "")
        ) {
          const { count, error } = await supabase
            .from("vector_files_view")
            .select("*", { count: "exact" })
            .eq("license", license)
            .eq("orientation", orientation);
          if (error) throw new Error(error.message);
          else {
            setTotalPages(Math.ceil(Number(count) / pageLimit));
          }
        }
      } else if (params.name !== undefined || null || "") {
        const { data: categoryData, error: categoryError } = await supabase
          .from("vector_category_view")
          .select("vector_id")
          .eq("category_name", `${decodeURIComponent(params.name)}`);
        if (categoryError) throw new Error(categoryError.message);
        else {
          const license = searchParams.get("license") ?? undefined;
          const orientation = searchParams.get("orientation") ?? undefined;
          const vectorIds = categoryData.map((item) => item.vector_id);
          if (
            (license === undefined || null || "") &&
            (orientation === undefined || null || "")
          ) {
            const { count, error: filesError } = await supabase
              .from("vector_files_view")
              .select("*", { count: "exact" })
              .in("vector_id", vectorIds);
            if (filesError) throw new Error(filesError.message);
            else {
              setTotalPages(Math.ceil(Number(count) / pageLimit));
            }
          } else if (
            (license !== undefined || null || "") &&
            (orientation === undefined || null || "")
          ) {
            const { count, error: filesError } = await supabase
              .from("vector_files_view")
              .select("*", { count: "exact" })
              .in("vector_id", vectorIds)
              .eq("license", license);
            if (filesError) throw new Error(filesError.message);
            else {
              setTotalPages(Math.ceil(Number(count) / pageLimit));
            }
          } else if (
            (license === undefined || null || "") &&
            (orientation !== undefined || null || "")
          ) {
            const { count, error: filesError } = await supabase
              .from("vector_files_view")
              .select("*", { count: "exact" })
              .in("vector_id", vectorIds)
              .eq("orientation", orientation);
            if (filesError) throw new Error(filesError.message);
            else {
              setTotalPages(Math.ceil(Number(count) / pageLimit));
            }
          } else if (
            (license !== undefined || null || "") &&
            (orientation !== undefined || null || "")
          ) {
            const { count, error: filesError } = await supabase
              .from("vector_files_view")
              .select("*", { count: "exact" })
              .in("vector_id", vectorIds)
              .eq("license", license)
              .eq("orientation", orientation);
            if (filesError) throw new Error(filesError.message);
            else {
              setTotalPages(Math.ceil(Number(count) / pageLimit));
            }
          }
        }
      }
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    getTotalPages();
    getVectorsData();
  }, [searchParams, params]);

  return (
    <VectorsDataContext.Provider
      value={{ vectors, setVectors, totalPages, loading }}
    >
      {children}
    </VectorsDataContext.Provider>
  );
};

export default function useVectorsData() {
  return useContext(VectorsDataContext);
}
