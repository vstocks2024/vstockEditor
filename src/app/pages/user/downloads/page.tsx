import { redirect } from "next/navigation";
import MainLayout from "./_components/MainLayout";
import FilterAndTableContextWrapper from "./_components/FilterAndTableContextWrapper";

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

export default async function UserDownloadsPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const { page,type } = await searchParams;
  if ((page === undefined || null || "") && (type === undefined || null || "")) {
    redirect(`/pages/user/downloads?page=1&type=vectors`);
  }
else if ((page !== undefined || null || "") && (type === undefined || null || "")) {
    redirect(`/pages/user/downloads?page=${page}&type=vectors`);
  }
  else if ((page === undefined || null || "") && (type !== undefined || null || "")) {
    redirect(`/pages/user/downloads?page=1&type=${type}`);
  }

  return (
    <MainLayout>
      <FilterAndTableContextWrapper />
    </MainLayout>
  );
}
