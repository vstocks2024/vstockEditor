"use client";
import { useEffect, useRef } from "react";
import { useSearchParams, useParams } from "next/navigation";
import supabase from "@/utils/supabase/supabaseBrowserClient";
import { useVideoStore } from "@/store/videoStore";

function buildQuery(
  base: ReturnType<typeof supabase.from>,
  { license, orientation, sort }: { license?: string; orientation?: string; sort?: string }
) {
  let q = base;
  if (license) q = q.eq("license", license) as typeof q;
  if (orientation) q = q.eq("orientation", orientation) as typeof q;
  if (sort === "asc") q = q.order("name", { ascending: true }) as typeof q;
  else if (sort === "desc") q = q.order("name", { ascending: false }) as typeof q;
  else if (sort === "newest") q = q.order("created_at", { ascending: false }) as typeof q;
  else if (sort === "oldest") q = q.order("created_at", { ascending: true }) as typeof q;
  else if (sort === "popular") q = q.order("likes", { ascending: false }) as typeof q;
  return q;
}

export default function useVideoDataFetcher() {
  const searchParams = useSearchParams();
  const params = useParams();
  const setVideos = useVideoStore((s) => s.setVideos);
  const setTotalPages = useVideoStore((s) => s.setTotalPages);
  const setLoading = useVideoStore((s) => s.setLoading);
  const setError = useVideoStore((s) => s.setError);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    if (abortRef.current) abortRef.current.abort();
    abortRef.current = new AbortController();

    const page = Number(searchParams.get("page") ?? 1);
    const pageLimit = Number(searchParams.get("limit") ?? 20);
    const license = searchParams.get("license") ?? undefined;
    const orientation = searchParams.get("orientation") ?? undefined;
    const sort = searchParams.get("sort") ?? undefined;
    const name = params?.name as string | undefined;

    async function fetch() {
      setLoading(true);
      setError(null);
      try {
        if (name) {
          const { data: tagData, error: tagError } = await supabase
            .from("video_tags_view")
            .select("video_id")
            .ilike("tag_name", `%${name}%`);
          if (tagError) throw new Error(tagError.message);
          const videoIds = (tagData ?? []).map((t: { video_id: string }) => t.video_id);

          let q = buildQuery(
            supabase.from("video_details").select("*").in("video_id", videoIds),
            { license, orientation, sort }
          );
          q = q.range((page - 1) * pageLimit, page * pageLimit - 1) as typeof q;
          const { data, error } = await q;
          if (error) throw new Error(error.message);
          setVideos(data ?? []);

          let cq = buildQuery(
            supabase.from("video_details").select("*", { count: "exact" }).in("video_id", videoIds),
            { license, orientation }
          );
          const { count, error: ce } = await cq;
          if (ce) throw new Error(ce.message);
          setTotalPages(Math.ceil(Number(count ?? 0) / pageLimit));
        } else {
          let q = buildQuery(
            supabase.from("video_details").select("*"),
            { license, orientation, sort }
          );
          q = q.range((page - 1) * pageLimit, page * pageLimit - 1) as typeof q;
          const { data, error } = await q;
          if (error) throw new Error(error.message);
          setVideos(data ?? []);

          let cq = buildQuery(
            supabase.from("video_details").select("*", { count: "exact" }),
            { license, orientation }
          );
          const { count, error: ce } = await cq;
          if (ce) throw new Error(ce.message);
          setTotalPages(Math.ceil(Number(count ?? 0) / pageLimit));
        }
      } catch (err: unknown) {
        if (err instanceof Error && err.name !== "AbortError") {
          setError(err.message ?? "Failed to load videos");
        }
      } finally {
        setLoading(false);
      }
    }

    fetch();
    return () => abortRef.current?.abort();
  }, [searchParams, params]);
}
