import Tabs from "../_components/Tabs";
import VectorContextsWrapper from "./_components/VectorContextsWrapper";
import { permanentRedirect } from "next/navigation";

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

export default async function VectorsPage({searchParams}:{searchParams:SearchParams}) {
  const {page}=await searchParams;
   if(page === undefined || null || "") return  permanentRedirect(`/pages/home/vectors?page=1`);
  return (
    <>
      <Tabs />
      <VectorContextsWrapper/>
    </>
  );
}

