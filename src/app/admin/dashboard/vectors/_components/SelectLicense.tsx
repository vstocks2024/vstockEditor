"use client";
import { memo } from "react";
import { Label, Radio } from "flowbite-react";

const SelectLicense = () => {
  // return (
  //         <div>
  //           <div className="my-2 block">
  //             <Label
  //               className="after:ml-0.5 after:text-red-500 after:content-['*'] text-gray-400"
  //               htmlFor="selectlicense"
  //             >
  //               License
  //             </Label>
  //           </div>
  //     <select defaultValue={""} required className=" w-[300px] border rounded-md px-2 py-2 focus:outline-none border-gray-800" id="vectorlicense" name="vectorlicense">
  //     <option  value={""}  disabled hidden>Choose an option</option>
  //       <option key={nanoid().toString()} value={`free`}>
  //         Free
  //       </option>
  //       <option key={nanoid().toString()} value={`premium`}>
  //         Premium
  //       </option>
  //     </select>
  //   </div>
  // );
    return (
      <div>
        <div className="my-2 block">
          <Label
            className=" after:ml-0.5 after:text-red-500 after:content-['*'] text-gray-400"
            htmlFor="selectlicense"
          >
            Select License
          </Label>
        </div>
  
        <div className="flex flex-row  items-center justify-start space-x-4">
          <div className="flex flex-row justify-center items-center gap-2">
            <Radio
              className="cursor-pointer"
              name="vectorlicense"
              value="free"
              // onChange={handleLicenseChange}
            />
            <Label htmlFor="free">Free</Label>
          </div>
          <div className="flex flex-row justify-center items-center gap-2">
            <Radio
              className="cursor-pointer"
              name="vectorlicense"
              value="premium"
              // onChange={handleLicenseChange}
            />
            <Label htmlFor="premium">Premium</Label>
          </div>
        </div>
      </div>
    );
};

export default memo(SelectLicense);
