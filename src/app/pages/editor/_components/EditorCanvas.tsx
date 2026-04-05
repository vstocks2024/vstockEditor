"use client";
import { ActiveTool } from "@/hooks/useFabricEditor";

interface EditorCanvasProps {
  wrapperRef: React.RefObject<HTMLDivElement | null>;
  activeTool: ActiveTool;
  zoom: number;
  canvasSize: { width: number; height: number };
  onDrop?: (e: React.DragEvent) => void;
}

export default function EditorCanvas({ wrapperRef, activeTool, canvasSize, onDrop }: EditorCanvasProps) {
  const getCursor = () => {
    switch (activeTool) {
      case "pan": return "grab";
      case "draw": return "crosshair";
      case "text": return "text";
      default: return "default";
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "copy";
  };

  return (
    <div
      className="flex-1 bg-[#1a1a2e] overflow-auto"
      style={{ cursor: getCursor() }}
      onDrop={onDrop}
      onDragOver={handleDragOver}
    >
      <div
        style={{
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "flex-start",
          padding: "40px",
          width: "max-content",
          minWidth: "100%",
          height: "max-content",
          minHeight: "100%",
        }}
      >
        <div style={{ margin: "auto" }}>
          <div
            ref={wrapperRef}
            style={{
              boxShadow: "0 25px 50px -12px rgba(0,0,0,0.8)",
              lineHeight: 0,
              position: "relative",
              width: `${canvasSize.width}px`,
              height: `${canvasSize.height}px`,
              background: "white",
            }}
          />
        </div>
      </div>
    </div>
  );
}
