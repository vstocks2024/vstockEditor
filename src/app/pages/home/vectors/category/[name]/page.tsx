import { permanentRedirect } from "next/navigation";
import Tabs from "../../../_components/Tabs";
import VectorContextsWrapper from "../../_components/VectorContextsWrapper";
type Params = Promise<{ name: string }>;
type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;
export default async function VectorsCategoryNamePage({
  params,
  searchParams,
}: {
  params: Params;
  searchParams: SearchParams;
}) {
  const { name } = await params;
  const { page, } = await searchParams;
  if (name === undefined || null || "") return  permanentRedirect(`/pages/home/vectors?page=${page || 1}`);

  return (
    <>
      <Tabs />
      <VectorContextsWrapper />
    </>
  );
}
