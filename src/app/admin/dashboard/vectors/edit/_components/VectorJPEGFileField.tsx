"use client";
import { FileInput, Label } from "flowbite-react";
import { useParams } from "next/navigation";
import React, { memo, useState } from "react";
import { handleChangeVectorJPEGFile } from "@/actions/admin/dashboard/vectors";

const VectorJPEGFileField = () => {
  const params = useParams<{ id: string }>();

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const handleChangeVectorJPEGFileWithVectorId =
    handleChangeVectorJPEGFile.bind(null, params.id);

  function handleFileInput(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    
    if (
      file?.type === "image/jpeg" &&
      (file?.name.endsWith(".jpg") || file?.name.endsWith(".jpeg"))
    ) {
      // eslint-disable-next-line @typescript-eslint/no-unused-expressions
      if (file?.size === undefined) {
        setError("Please select an JPEG or JPG file only between 1KB to 5MB size");
        setTimeout(() => {
          setMessage("");
          setError("");
        }, 15000);
      } else {
        setMessage(
          `File of Size ${(file.size / 1024).toFixed(2)}KB is selected`
        );
        setTimeout(() => {
          setMessage("");
          setError("");
        }, 5000);
      }
    } else {
      setError(
        "Please select an JPEG or JPG file only between 1KB to 5MB size"
      );
      setTimeout(() => {
        setMessage("");
        setError("");
      }, 15000);
    }
  }
  return (
    <div>
      <form
        action={handleChangeVectorJPEGFileWithVectorId}
        className="space-y-4 mt-10 w-[80%]"
      >
        <Label
          className=" after:ml-0.5 after:text-red-500 after:content-['*'] text-gray-400 my-2 block"
          htmlFor="vectorfile"
        >
          Change Vector JPEG File
        </Label>
        <FileInput
          onChange={handleFileInput}
          required
          name="vectorjpegfile"
          sizing="lg"
        />
        <div className="flex flex-row items-center justify-start space-x-4">
          <button
            type="submit"
            className="bg-[#2E67DD] disabled:bg-[#2E67FF] cursor-pointer text-white rounded p-2 w-[200px]"
          >
            Upload
          </button>
          <button
            onClick={() => {
              setMessage("");
              setError("");
            }}
            className="border-[#2E67DD] bg-none cursor-pointer text-[#2E67DD] hover:text-white hover:border-none hover:bg-blue-500 border rounded p-2 w-[200px]"
            type="reset"
          >
            Reset
          </button>
        </div>
      </form>
      {message && <p className="text-green-500 text-sm my-1">{message}</p>}
      {error && <p className="text-red-500 text-sm my-1">{error}</p>}
    </div>
  );
};

export default memo(VectorJPEGFileField);
