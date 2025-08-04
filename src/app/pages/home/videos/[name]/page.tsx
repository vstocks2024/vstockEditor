import { permanentRedirect } from "next/navigation";
type Params = Promise<{ name: string }>
type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>

export default async function VideosNamePage({
    params,
    searchParams,
  }: {
    params: Params
    searchParams: SearchParams
  }){
    const {name}=await params;
    const { page } = await searchParams;
    if(name.toLowerCase()!=="category" &&  name.toLowerCase()!=="categories")
    permanentRedirect(`/pages/home/videos/category/${name}?page=${page || 1}`);
    else permanentRedirect(`/pages/home/videos?page=${page || 1}`);
}