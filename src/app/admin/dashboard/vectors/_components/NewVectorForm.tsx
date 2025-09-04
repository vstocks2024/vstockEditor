"use client";
import { Button, Label, Textarea, TextInput } from "flowbite-react";
import { memo, useActionState } from "react";
import SelectCategory from "./SelectCategory";
import SelectTags from "./SelectTags";
import SelectLicense from "./SelectLicense";
import SelectOrientation from "./SelectOrientation";
import { handleVectorFormSubmit } from "@/actions/admin/dashboard/vectors";
import VectorJPEGFileUpload from "./VectorJPEGFileUpload";
import VectorSVGFileUpload from "./VectorSVGFileUpload";
import VectorAIFileUpload from "./VectorAIFileUpload";
import VectorDescription from "./VectorDescription";
import VectorName from "./VectorName";
const initialState = {
  vectorname: undefined,
  vectordescription: undefined,
  vectorcategories: undefined,
  vectortags: undefined,
  vectorlicense: undefined,
  vectororientation: undefined,
  vectorjpegfile:undefined,
  vectorsvgfile:undefined,
  vectoraifile:undefined,
        status: undefined,
      statusCode: undefined,
      message: undefined,
};

const NewVectorForm = () => {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [data, action, pending] = useActionState(
    handleVectorFormSubmit,
    initialState
  );
  return (
    <div>
    <form
      action={action}
      className="mx-2 my-2 p-4 w-full flex-col  gap-4 border-2  rounded-md border-gray-400"
    >
    <VectorName/>
     <VectorDescription/>
    <SelectCategory />
    <SelectTags />
    <SelectLicense />
    <SelectOrientation />
    <VectorJPEGFileUpload/>
    <VectorSVGFileUpload/>
    <VectorAIFileUpload/>
      
      <div className="flex flex-row my-2 items-center space-x-4">
        <Button
          className={`${pending ? "cursor-wait" : "cursor-pointer"} w-[200px]`}
          disabled={pending}
          type="submit"
        >
          {pending ? "Submitting" : "Submit"}
        </Button>
        <Button outline className="w-[200px]  cursor-pointer" type="reset">
          Reset
        </Button>
      </div>
    </form>
      {data && <p className={`${data?.status==="OK" ?  "text-green-500":"text-red-500"} text-sm`}>{data?.message}</p> }
    </div>
  );
};

export default memo(NewVectorForm);
