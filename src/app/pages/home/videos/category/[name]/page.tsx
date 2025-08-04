import { permanentRedirect } from "next/navigation";
import MainNestedLayout from "../../../_components/MainNestedLayout";
import Tabs from "../../../_components/Tabs";
import VideoContextsWrapper from "../../_components/VideoContextsWrapper";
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
    const { page } = await searchParams;
if(name===undefined || null || "") permanentRedirect("/pages/home/videos?page=1");
    else if(name!== undefined || null || "") {
        if(page===undefined|| null || ""){
          permanentRedirect(`/pages/home/videos/category/${decodeURIComponent(name)}?page=1`);
        }
    }
  return (
    <>
      <MainNestedLayout>
        <Tabs />
        <VideoContextsWrapper/>
      </MainNestedLayout>
    </>
  );
}
