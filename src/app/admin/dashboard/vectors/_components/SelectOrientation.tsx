"use client";
import { memo } from "react";
import { Label, Radio } from "flowbite-react";

const SelectOrientation = () => {
  // return (
  //       <div>
  //           <div className="my-2 block">
  //             <Label
  //               className=" after:ml-0.5 after:text-red-500 after:content-['*'] text-gray-400"
  //               htmlFor="selectorientation"
  //             >
  //               Orientation
  //             </Label>
  //           </div>
  //     <select id="vectororientation" name="vectororientation" defaultValue={""} required className="focus:outline-none w-[300px] rounded-md px-2 py-2 border border-gray-800">
  //     <option  value={""} disabled hidden>Choose an option</option>
  //       <option key={nanoid().toString()} value={`horizontal`}>
  //         Landscape
  //       </option>
  //       <option key={nanoid().toString()} value={`vertical`}>
  //         Portarit
  //       </option>
  //       <option key={nanoid().toString()} value={`square`}>
  //         Square
  //       </option>
  //     </select>
  //   </div>
  // );
  const handleOrientationChange = async (e: React.ChangeEvent<HTMLInputElement>) =>{
    console.log(e.target.value);
  };
  return (
    <div>
      <div className="my-2 block">
        <Label
          className=" after:ml-0.5 after:text-red-500 after:content-['*'] text-gray-400"
          htmlFor="selectorientation"
        >
          Change Orientation
        </Label>
      </div>

      <div className="flex flex-row  items-center justify-start space-x-4">
        <div className="flex flex-row justify-center items-center gap-2">
          <Radio
            className="cursor-pointer"
            name="vectororientation"
            value="horizontal"
            onChange={handleOrientationChange}
          />
          <Label htmlFor="horizontal">Horizontal</Label>
        </div>
        <div className="flex  flex-row  justify-center items-center gap-2">
          <Radio
            className="cursor-pointer"
            name="vectororientation"
            value="vertical"
            onChange={handleOrientationChange}
          />
          <Label htmlFor="vertical">Vertical</Label>
        </div>
        <div className="flex flex-row justify-center items-center gap-2">
          <Radio
            className="cursor-pointer"
            name="vectororientation"
            value="square"
            onChange={handleOrientationChange}
          />
          <Label htmlFor="square">Square</Label>
        </div>
      </div>
    </div>
  );
};

export default memo(SelectOrientation);
