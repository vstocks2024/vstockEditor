import { permanentRedirect } from "next/navigation";

export default function EditorPage() {
  permanentRedirect("/pages/editor/new");
}