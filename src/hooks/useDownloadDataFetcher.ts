"use client";
import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import supabase from "@/utils/supabase/supabaseBrowserClient";
import { useDownloadStore } from "@/store/downloadStore";

const PAGE_LIMIT = 10;

export default function useDownloadDataFetcher() {
  const searchParams = useSearchParams();
  const setVectors = useDownloadStore((s) => s.setVectors);
  const setVideos = useDownloadStore((s) => s.setVideos);
  const setTotalVectorPages = useDownloadStore((s) => s.setTotalVectorPages);
  const setTotalVideoPages = useDownloadStore((s) => s.setTotalVideoPages);
  const setLoading = useDownloadStore((s) => s.setLoading);
  const setError = useDownloadStore((s) => s.setError);

  useEffect(() => {
    const type = searchParams.get("type");
    const page = Number(searchParams.get("page") ?? 1);

    async function fetch() {
      setLoading(true);
      setError(null);
      try {
        const {
          data: { user },
        } = await supabase.auth.getUser();

        if (!user) {
          setLoading(false);
          return;
        }

        if (type === "vectors") {
          const { data, error } = await supabase
            .from("user_vector_download")
            .select("vector_id")
            .eq("user_id", user.id)
            .range((page - 1) * PAGE_LIMIT, page * PAGE_LIMIT - 1);
          if (error) throw new Error(error.message);

          const vectorIds = (data ?? []).map((i: { vector_id: string }) => i.vector_id);
          const { data: vd, error: ve } = await supabase
            .from("vector_files_view")
            .select("*")
            .in("vector_id", vectorIds);
          if (ve) throw new Error(ve.message);
          setVectors(vd ?? []);

          const { count, error: ce } = await supabase
            .from("user_vector_download")
            .select("*", { count: "exact" })
            .eq("user_id", user.id);
          if (ce) throw new Error(ce.message);
          setTotalVectorPages(Math.ceil(Number(count ?? 0) / PAGE_LIMIT));
        } else if (type === "videos") {
          const { data, error } = await supabase
            .from("user_video_download")
            .select("video_id")
            .eq("user_id", user.id)
            .range((page - 1) * PAGE_LIMIT, page * PAGE_LIMIT - 1);
          if (error) throw new Error(error.message);

          const videoIds = (data ?? []).map((i: { video_id: string }) => i.video_id);
          const { data: vd, error: ve } = await supabase
            .from("video_details")
            .select("*")
            .in("video_id", videoIds);
          if (ve) throw new Error(ve.message);
          setVideos(vd ?? []);

          const { count, error: ce } = await supabase
            .from("user_video_download")
            .select("*", { count: "exact" })
            .eq("user_id", user.id);
          if (ce) throw new Error(ce.message);
          setTotalVideoPages(Math.ceil(Number(count ?? 0) / PAGE_LIMIT));
        }
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : "Failed to load downloads");
      } finally {
        setLoading(false);
      }
    }

    fetch();
  }, [searchParams]);
}
