import { permanentRedirect } from "next/navigation";
import Tabs from "../../../_components/Tabs";
import VideoContextsWrapper from "../../_components/VideoContextsWrapper";
export const dynamic = 'force-dynamic';
type Params = Promise<{ name: string }>
type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>
export default async function VideosCategoryNamePage({
    params,
    searchParams,
  }: {
    params: Params
    searchParams: SearchParams
  }){
    const {name}=await params;
    const { page ,limit } = await searchParams;
    if(name===undefined || null || "")  return permanentRedirect(`/pages/home/videos?page=${page ?? 1}&limit=${limit ?? 20}`)
    else if(name!== undefined || null || "") 
      {  
        if((page!== undefined || null || "") || (limit!== undefined || null || "") ) { 
         return permanentRedirect(`/pages/home/videos/category/${decodeURIComponent(name)}?page=${page ?? 1}&limit=${limit ?? 20}`)
      }  
      else{
    return (
    <>
        <Tabs />
        <VideoContextsWrapper/>
    </>
  );
      }  
  } 
}
