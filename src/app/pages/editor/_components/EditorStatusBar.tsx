"use client";
import { useFabricEditor } from "@/hooks/useFabricEditor";
import { MousePointer2, Layers, ZoomIn, ZoomOut, Maximize2 } from "lucide-react";

interface StatusBarProps {
  editor: ReturnType<typeof useFabricEditor>;
}

export default function EditorStatusBar({ editor }: StatusBarProps) {
  const { zoom, canvasSize, selectedObjects, layers, zoomIn, zoomOut, zoomToFit, zoomTo } = editor;

  return (
    <div className="flex items-center justify-between px-4 h-8 bg-[#0f172a] border-t border-white/10 shrink-0 text-xs text-gray-400">
      <div className="flex items-center gap-4">
        <span className="flex items-center gap-1.5">
          <Layers size={11} />
          {layers.length} object{layers.length !== 1 ? "s" : ""}
        </span>
        {selectedObjects.length > 0 && (
          <span className="flex items-center gap-1.5 text-indigo-300">
            <MousePointer2 size={11} />
            {selectedObjects.length} selected
          </span>
        )}
      </div>

      <div className="flex items-center gap-3">
        <span>{canvasSize.width} × {canvasSize.height}px</span>
        <div className="flex items-center gap-1">
          <button onClick={zoomOut} className="hover:text-white transition-colors p-0.5"><ZoomOut size={12} /></button>
          <input
            type="range"
            min="10" max="300" step="5"
            value={Math.round(zoom * 100)}
            onChange={(e) => zoomTo(Number(e.target.value) / 100)}
            className="w-20 accent-indigo-500 h-1"
          />
          <button onClick={zoomIn} className="hover:text-white transition-colors p-0.5"><ZoomIn size={12} /></button>
          <button
            onClick={zoomToFit}
            className="hover:text-white transition-colors px-1.5 py-0.5 rounded hover:bg-white/10"
          >
            {Math.round(zoom * 100)}%
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2 text-gray-500 text-[10px]">
        <span>Ctrl+Z Undo</span>
        <span>Del Delete</span>
        <span>Alt+Drag Pan</span>
      </div>
    </div>
  );
}
