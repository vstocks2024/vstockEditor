import { permanentRedirect } from "next/navigation";
// import MainNestedLayout from "./_components/MainNestedLayout";
import Tabs from "../_components/Tabs";
import VideoContextsWrapper from "./_components/VideoContextsWrapper";
export const dynamic = 'force-dynamic';

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;


export default async function VideosPage({searchParams}:{searchParams:SearchParams}) {

  // if(Math.random()>0.2) throw new Error("Random error for testing error boundary");
  const {page,limit}=await searchParams;
   if((page === undefined || null || "") || (limit === undefined || null || "")) permanentRedirect(`/pages/home/videos?page=${page ?? 1}&limit=${limit ?? 20}`);
  return (
    <>
      <Tabs />
      <VideoContextsWrapper/>
    </>
  );
}
