"use client";
import dynamic from "next/dynamic";

const EditorApp = dynamic(() => import("../_components/EditorApp"), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center h-screen bg-[#0f172a] text-gray-400 text-sm gap-3">
      <div className="w-5 h-5 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
      Loading Editor...
    </div>
  ),
});

export default function EditorPageWithId() {
  return <EditorApp />;
}
