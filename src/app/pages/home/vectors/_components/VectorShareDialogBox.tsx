"use client";
import { Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { memo, useEffect, useState } from "react";
import useLoggedInAdmin from "@/context/useLoggedInAdmin";
import useLoggedInUser from "@/context/useLoggedInUser";
import useVectorModal from "@/context/useVectorModal";
import supabase from "@/utils/supabase/supabaseBrowserClient";

const VectorShareDialogBox = ({ children }: { children: React.ReactNode }) => {
  const { selectedVector } = useVectorModal();
  const { loggedInUser } = useLoggedInUser();
  const { loggedInAdmin } = useLoggedInAdmin();
  const [signedUrl, setSignedUrl] = useState<string | null>(null);
  async function handleGetSignedUrl() {
    const { data, error } = await supabase.storage
      .from(`${process.env.NEXT_PUBLIC_SUPABASE_BUCKET_NAME}`)
      .createSignedUrl(`${selectedVector.jpeg_path}`, 60);
    if (error) throw new Error(error.message);
    setSignedUrl(data.signedUrl);
  }
  async function handleClickShare() {
    try {
      if (loggedInUser && !loggedInAdmin) {
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const { data, error } = await supabase
          .from("user_shared_vector")
          .insert({
            user_id: loggedInUser.id,
            vector_id: selectedVector.vector_id,
          });
        if (error) throw new Error(error.message);
      } else if (!loggedInUser && loggedInAdmin) {
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const { data, error } = await supabase
          .from("user_shared_vector")
          .insert({
            user_id: loggedInAdmin.id,
            vector_id: selectedVector.vector_id,
          });
        if (error) throw new Error(error.message);
      }
    } catch (error) {
      console.error("Error sharing vector:", error);
    }
  }

  useEffect(() => {
    handleGetSignedUrl();
  }, []);
  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-md  xl:max-w-lg   bg-white">
        <DialogHeader>
          <DialogTitle>Share link</DialogTitle>
          <DialogDescription>
            {/* Anyone who has this link will be able to view this. */}
          </DialogDescription>
        </DialogHeader>
        <div className="flex items-center space-x-2">
          <div className="grid flex-1 gap-2">
            <Label htmlFor="link" className="sr-only">
              Link
            </Label>
            <Input
              id="link"
              defaultValue={signedUrl ? signedUrl : ""}
              readOnly
            />
          </div>
          <Button
            onClick={handleClickShare}
            type="submit"
            size="sm"
            className="px-3 cursor-pointer"
          >
            <span className="sr-only">Copy</span>
            <Copy />
          </Button>
        </div>
        <DialogFooter className="sm:justify-start">
          <DialogClose asChild>
            <Button
              type="button"
              className="border cursor-pointer hover:text-white hover:bg-[#2E67DD] hover:border-none"
            >
              Close
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default memo(VectorShareDialogBox);
