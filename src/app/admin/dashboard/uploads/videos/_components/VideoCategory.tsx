// "use client";
// import { createClient } from "@/utils/supabase/client";
// import { Label } from "flowbite-react";
// import { nanoid } from "nanoid";
// import React, { memo, useEffect, useState } from "react";
// import { MdClose } from "react-icons/md";

// type Category = { id: string; name: string };

// const VideoCategory = () => {
//   const [categories, setCategories] = useState<Category[]>([]);
//   const [selectedIds, setSelectedIds] = useState<Category[]>([]);
//   async function handleCategoryUpdate(e: React.ChangeEvent<HTMLSelectElement>) {
//     if (!e.target) return;
//     const foundObject = categories.find(
//       (item) => (item as { id: string }).id === `${e.target.value}`
//     );
//     if (foundObject) {
//       setSelectedIds((prev) => [...prev, foundObject]);
//        const result = categories.filter((item1) =>(item1.id!== foundObject.id));
//       setCategories(result);
//     }
//   }
//   async function getCategory() {
//     const supabase = createClient();
//     const { data, error } = await supabase.from("category").select("id,name");
//     if (error) throw new Error(error.message);
//     else {
//       // const result = data.filter(item => !selectedIds.includes(item.id));
//       setCategories(data)
//     }
//   }
//   useEffect(() => {
//     getCategory();
//   }, []);

//   return (
//     <div>
//       <div className="my-2 block  font-primary">
//         <Label
//           className="after:ml-0.5 after:text-red-500 after:content-['*'] text-gray-400"
//           htmlFor="videocategory"
//         >
//           Video Category
//         </Label>
//       </div>
//       <div className="flex flex-row items-start  justify-start space-x-2">
//         <select
//           defaultValue={""}
//           onChange={handleCategoryUpdate}
//           className="w-[30%] border focus:outline-blue-700 p-2 cursor-pointer  rounded-md"
//         >
//           <option value={""} disabled hidden>
//             Choose an option
//           </option>
//           {categories &&
//             // eslint-disable-next-line @typescript-eslint/no-explicit-any
//             categories.map((item: any) => {
//               return (
//                 <option value={item.id} key={nanoid().toString()}>
//                   {item.name}
//                 </option>
//               );
//             })}
//         </select>
//         <ul className="flex flex-row flex-wrap items-center justify-start  w-[65%] gap-2">
//           {selectedIds &&
//             // eslint-disable-next-line @typescript-eslint/no-explicit-any
//             selectedIds.map((item: any) => {
//               return (
//                 <li
//                   key={nanoid().toString()}
//                   className="flex flex-row  space-x-1 items-center justify-between px-2.5 py-1.5 bg-[#2E67DD] rounded-full border-none"
//                 >
//                   <span className="text-[14px] text-white">{item.name}</span>
//                   <MdClose
//                     className="cursor-pointer"
//                     color="white"
//                     //  onClick={() =>
//                     //    handleCatgeoryDelete(params.id, item.category_id)
//                     //  }
//                     size={18}
//                   />
//                 </li>
//               );
//             })}
//         </ul>
//       </div>
//     </div>
//   );
// };

// export default memo(VideoCategory);

"use client";
import { createClient } from "@/utils/supabase/client";
import { Label } from "flowbite-react";
import { nanoid } from "nanoid";
import React, { memo, useEffect, useState } from "react";

const VideoCategory = () => {
  const [categories, setCategories] = useState<unknown[] | null>([]);
  async function getCategory() {
    const supabase = createClient();
    const { data, error } = await supabase.from("category").select("*");
    if (error) throw new Error(error.message);
    else {
      setCategories(data);
    }
  }
  useEffect(() => {
    getCategory();
  }, []);

  return (
    <div>
      <div className="my-2 block  font-primary">
        <Label
          className="after:ml-0.5 after:text-red-500 after:content-['*'] text-gray-400"
          htmlFor="videocategory"
        >
          Video Category
        </Label>
      </div>
      <div className="flex flex-row items-start  justify-start space-x-2">
        <select id="videocategory" 
        name="videocategory"
        multiple 
        required
        className="w-[40%] h-[200px] border focus:outline-[#2E67DD] p-2 cursor-pointer  rounded-md">
          {categories &&
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            categories.map((item: any) => {
              return (
                <option value={item.id} key={nanoid().toString()}>
                  {item.name}
                </option>
              );
            })}
        </select>
      </div>
    </div>
  );
};

export default memo(VideoCategory);
