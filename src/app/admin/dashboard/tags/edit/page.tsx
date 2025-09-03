import { permanentRedirect } from "next/navigation";

export default function TagsPage(){
    return permanentRedirect("/admin/dashboard/tags");
}