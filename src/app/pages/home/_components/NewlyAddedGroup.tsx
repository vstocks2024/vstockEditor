import React, { memo, Suspense } from "react";
import NewlyAddedGroupOne from "./NewlyAddedGroupOne";
import NewlyAddedGroupTwo from "./NewlyAddedGroupTwo";
import NewlyAddedImgOne from "./NewlyAddedImgOne";
import NewlyAddedImgTwo from "./NewlyAddedImgTwo";
import NewlyAddedImgThree from "./NewlyAddedImgThree";
import NewlyAddedImgFour from "./NewlyAddedImgFour";
import LoadingVector from "../vectors/_components/LoadingVector";
import { createClient } from "@/utils/supabase/server";

const NewlyAddedGroup = async () => {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("vector_files_view")
    .select("jpeg_path")
    .order("created_at", { ascending: false })
    .range(0, 4);
  if (error) throw new Error(error.message);

  return (
    <>
      <div className="flex flex-col items-center justify-between space-y-8 xl:hidden w-full">
        <NewlyAddedGroupOne
          props={{ path1: data[0].jpeg_path, path2: data[1].jpeg_path }}
        />
        <NewlyAddedGroupTwo
          props={{ path3: data[2].jpeg_path, path4: data[3].jpeg_path }}
        />
      </div>
      <div className="hidden xl:flex xl:flex-row items-center justify-between  w-full 2xl:max-w-[1440px]">
        <Suspense fallback={<LoadingVector />}>
          <NewlyAddedImgOne path={data[0].jpeg_path} />
        </Suspense>
        <Suspense fallback={<LoadingVector />}>
          <NewlyAddedImgTwo path={data[1].jpeg_path} />
        </Suspense>
        <Suspense fallback={<LoadingVector />}>
          <NewlyAddedImgThree path={data[2].jpeg_path} />
        </Suspense>
        <Suspense fallback={<LoadingVector />}>
          <NewlyAddedImgFour path={data[3].jpeg_path} />
        </Suspense>
      </div>
    </>
  );
};

export default memo(NewlyAddedGroup);
