"use client";
import { useCallback } from "react";
import { useFabricEditor } from "@/hooks/useFabricEditor";
import EditorToolbar from "./EditorToolbar";
import LeftPanel from "./LeftPanel";
import EditorStatusBar from "./EditorStatusBar";
import LayersPanel from "./LayersPanel";
import PropertiesPanel from "./PropertiesPanel";
import EditorCanvas from "./EditorCanvas";

export default function EditorApp() {
  const editor = useFabricEditor();
  const { wrapperRef, activeTool, zoom, canvasSize, addImage } = editor;

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    const files = Array.from(e.dataTransfer.files);
    files.forEach((file) => {
      if (file.type.startsWith("image/")) {
        const url = URL.createObjectURL(file);
        addImage(url, file.name);
      }
    });
    const url = e.dataTransfer.getData("text/uri-list") || e.dataTransfer.getData("text/plain");
    if (url && url.startsWith("http")) addImage(url);
  }, [addImage]);

  return (
    <div className="flex flex-col h-screen bg-[#0f172a] overflow-hidden select-none">
      {/* Top Toolbar */}
      <EditorToolbar editor={editor} />

      {/* Main workspace */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Panel */}
        <LeftPanel editor={editor} />

        {/* Layers Panel */}
        <LayersPanel editor={editor} />

        {/* Canvas */}
        <EditorCanvas
          wrapperRef={wrapperRef}
          activeTool={activeTool}
          zoom={zoom}
          canvasSize={canvasSize}
          onDrop={handleDrop}
        />

        {/* Properties Panel */}
        <PropertiesPanel editor={editor} />
      </div>

      {/* Status Bar */}
      <EditorStatusBar editor={editor} />
    </div>
  );
}
