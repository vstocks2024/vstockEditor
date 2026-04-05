"use client";
import { useState, useRef } from "react";
import { useFabricEditor } from "@/hooks/useFabricEditor";
import {
  Undo2, Redo2, Copy, Clipboard, Trash2, Group, Ungroup,
  BringToFront, SendToBack, AlignLeft, AlignCenter, AlignRight,
  AlignStartVertical, AlignCenterVertical, AlignEndVertical,
  Download, FileJson, ImageDown, ZoomIn, ZoomOut, Maximize2,
  ChevronDown, Lock, Layers, Grid3X3, Magnet, MoreHorizontal,
  RefreshCw, FileUp
} from "lucide-react";
import * as fabric from "fabric";

interface EditorToolbarProps {
  editor: ReturnType<typeof useFabricEditor>;
}

function ToolbarBtn({ onClick, title, children, active, disabled }: {
  onClick: () => void;
  title: string;
  children: React.ReactNode;
  active?: boolean;
  disabled?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      title={title}
      disabled={disabled}
      className={`p-1.5 rounded transition-colors ${disabled ? "opacity-30 cursor-not-allowed" : "hover:bg-white/10"} ${active ? "bg-white/15 text-indigo-300" : "text-gray-300"}`}
    >
      {children}
    </button>
  );
}

function Separator() {
  return <div className="w-px h-6 bg-white/10 mx-1" />;
}

export default function EditorToolbar({ editor }: EditorToolbarProps) {
  const {
    undo, redo, copyObject, pasteObject, deleteSelected, selectAll,
    groupSelected, ungroupSelected, bringToFront, sendToBack, bringForward, sendBackward,
    alignObjects, distributeObjects, lockObject,
    exportAsPNG, exportAsSVG, exportAsJSON, loadFromJSON, clearCanvas,
    zoomIn, zoomOut, zoomToFit, zoomTo, zoom,
    showGrid, setShowGrid, snapToGrid, setSnapToGrid,
    selectedObjects, canvasSize, resizeCanvas,
  } = editor;

  const [showExport, setShowExport] = useState(false);
  const [showAlign, setShowAlign] = useState(false);
  const [showZoom, setShowZoom] = useState(false);
  const [showCanvasSize, setShowCanvasSize] = useState(false);
  const [customW, setCustomW] = useState(String(canvasSize.width));
  const [customH, setCustomH] = useState(String(canvasSize.height));
  const fileInput = useRef<HTMLInputElement>(null);
  const jsonInput = useRef<HTMLInputElement>(null);
  const hasSelection = selectedObjects.length > 0;
  const hasMultiple = selectedObjects.length > 1;

  const CANVAS_PRESETS = [
    { name: "HD (1920×1080)", w: 1920, h: 1080 },
    { name: "Square (1080×1080)", w: 1080, h: 1080 },
    { name: "A4 (794×1123)", w: 794, h: 1123 },
    { name: "Twitter (1200×675)", w: 1200, h: 675 },
    { name: "Story (1080×1920)", w: 1080, h: 1920 },
    { name: "Presentation (1280×720)", w: 1280, h: 720 },
  ];

  const ZOOM_PRESETS = [0.25, 0.5, 0.75, 1, 1.25, 1.5, 2];

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    editor.addImage(url, file.name);
    e.target.value = "";
  };

  const handleJSONLoad = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const txt = ev.target?.result as string;
      if (txt) loadFromJSON(txt);
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  return (
    <div className="flex items-center gap-0.5 px-3 h-12 bg-[#16213e] border-b border-white/10 shrink-0 overflow-x-auto">
      <input ref={fileInput} type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
      <input ref={jsonInput} type="file" accept=".json" className="hidden" onChange={handleJSONLoad} />

      {/* File */}
      <ToolbarBtn onClick={clearCanvas} title="New Canvas">
        <RefreshCw size={15} />
      </ToolbarBtn>
      <ToolbarBtn onClick={() => jsonInput.current?.click()} title="Load JSON">
        <FileUp size={15} />
      </ToolbarBtn>

      <Separator />

      {/* Edit */}
      <ToolbarBtn onClick={undo} title="Undo (Ctrl+Z)"><Undo2 size={15} /></ToolbarBtn>
      <ToolbarBtn onClick={redo} title="Redo (Ctrl+Y)"><Redo2 size={15} /></ToolbarBtn>

      <Separator />

      <ToolbarBtn onClick={copyObject} title="Copy (Ctrl+C)" disabled={!hasSelection}><Copy size={15} /></ToolbarBtn>
      <ToolbarBtn onClick={pasteObject} title="Paste (Ctrl+V)"><Clipboard size={15} /></ToolbarBtn>
      <ToolbarBtn onClick={deleteSelected} title="Delete (Del)" disabled={!hasSelection}><Trash2 size={15} /></ToolbarBtn>

      <Separator />

      {/* Group */}
      <ToolbarBtn onClick={groupSelected} title="Group (Ctrl+G)" disabled={!hasMultiple}><Group size={15} /></ToolbarBtn>
      <ToolbarBtn onClick={ungroupSelected} title="Ungroup" disabled={!hasSelection}><Ungroup size={15} /></ToolbarBtn>
      <ToolbarBtn onClick={() => lockObject()} title="Lock/Unlock" disabled={!hasSelection}><Lock size={15} /></ToolbarBtn>

      <Separator />

      {/* Layer order */}
      <ToolbarBtn onClick={bringToFront} title="Bring to Front" disabled={!hasSelection}><BringToFront size={15} /></ToolbarBtn>
      <ToolbarBtn onClick={bringForward} title="Bring Forward" disabled={!hasSelection}><Layers size={15} /></ToolbarBtn>
      <ToolbarBtn onClick={sendBackward} title="Send Backward" disabled={!hasSelection}>
        <Layers size={15} className="rotate-180" />
      </ToolbarBtn>
      <ToolbarBtn onClick={sendToBack} title="Send to Back" disabled={!hasSelection}><SendToBack size={15} /></ToolbarBtn>

      <Separator />

      {/* Align */}
      <div className="relative">
        <ToolbarBtn onClick={() => setShowAlign(!showAlign)} title="Align" disabled={!hasMultiple}>
          <span className="flex items-center gap-0.5"><AlignLeft size={15} /><ChevronDown size={10} /></span>
        </ToolbarBtn>
        {showAlign && (
          <div className="absolute top-full left-0 mt-1 bg-[#16213e] border border-white/10 rounded-lg p-2 z-50 shadow-xl">
            <div className="text-xs text-gray-400 px-1 mb-1 font-medium">Align</div>
            <div className="grid grid-cols-3 gap-1 mb-2">
              {[
                { icon: <AlignLeft size={14} />, dir: "left" as const, title: "Align Left" },
                { icon: <AlignCenter size={14} />, dir: "center" as const, title: "Align Center" },
                { icon: <AlignRight size={14} />, dir: "right" as const, title: "Align Right" },
                { icon: <AlignStartVertical size={14} />, dir: "top" as const, title: "Align Top" },
                { icon: <AlignCenterVertical size={14} />, dir: "middle" as const, title: "Align Middle" },
                { icon: <AlignEndVertical size={14} />, dir: "bottom" as const, title: "Align Bottom" },
              ].map(({ icon, dir, title }) => (
                <button key={dir} onClick={() => { alignObjects(dir); setShowAlign(false); }}
                  title={title}
                  className="p-2 rounded hover:bg-white/10 text-gray-300 transition-colors">
                  {icon}
                </button>
              ))}
            </div>
            <div className="text-xs text-gray-400 px-1 mb-1 font-medium">Distribute</div>
            <div className="grid grid-cols-2 gap-1">
              <button onClick={() => { distributeObjects("horizontal"); setShowAlign(false); }}
                className="px-2 py-1 rounded hover:bg-white/10 text-gray-300 text-xs transition-colors">H. Distribute</button>
              <button onClick={() => { distributeObjects("vertical"); setShowAlign(false); }}
                className="px-2 py-1 rounded hover:bg-white/10 text-gray-300 text-xs transition-colors">V. Distribute</button>
            </div>
          </div>
        )}
      </div>

      <Separator />

      {/* View */}
      <ToolbarBtn onClick={() => setShowGrid(!showGrid)} title="Toggle Grid" active={showGrid}><Grid3X3 size={15} /></ToolbarBtn>
      <ToolbarBtn onClick={() => setSnapToGrid(!snapToGrid)} title="Snap to Grid" active={snapToGrid}><Magnet size={15} /></ToolbarBtn>

      <Separator />

      {/* Zoom */}
      <div className="relative">
        <button
          onClick={() => setShowZoom(!showZoom)}
          className="flex items-center gap-1 px-2 py-1 rounded hover:bg-white/10 text-gray-300 text-xs font-medium min-w-[70px] justify-between"
        >
          {Math.round(zoom * 100)}%
          <ChevronDown size={10} />
        </button>
        {showZoom && (
          <div className="absolute top-full left-0 mt-1 bg-[#16213e] border border-white/10 rounded-lg py-1 z-50 shadow-xl min-w-[120px]">
            {ZOOM_PRESETS.map((z) => (
              <button key={z} onClick={() => { zoomTo(z); setShowZoom(false); }}
                className={`w-full text-left px-3 py-1.5 text-xs hover:bg-white/10 transition-colors ${Math.abs(zoom - z) < 0.01 ? "text-indigo-300" : "text-gray-300"}`}>
                {Math.round(z * 100)}%
              </button>
            ))}
            <div className="border-t border-white/10 mt-1 pt-1">
              <button onClick={() => { zoomToFit(); setShowZoom(false); }}
                className="w-full text-left px-3 py-1.5 text-xs hover:bg-white/10 text-gray-300 transition-colors">
                Fit to Screen
              </button>
            </div>
          </div>
        )}
      </div>
      <ToolbarBtn onClick={zoomOut} title="Zoom Out"><ZoomOut size={15} /></ToolbarBtn>
      <ToolbarBtn onClick={zoomIn} title="Zoom In"><ZoomIn size={15} /></ToolbarBtn>
      <ToolbarBtn onClick={zoomToFit} title="Fit"><Maximize2 size={15} /></ToolbarBtn>

      <Separator />

      {/* Canvas Size */}
      <div className="relative">
        <button onClick={() => setShowCanvasSize(!showCanvasSize)}
          className="flex items-center gap-1 px-2 py-1 rounded hover:bg-white/10 text-gray-300 text-xs">
          {canvasSize.width}×{canvasSize.height}
          <ChevronDown size={10} />
        </button>
        {showCanvasSize && (
          <div className="absolute top-full left-0 mt-1 bg-[#16213e] border border-white/10 rounded-lg p-3 z-50 shadow-xl min-w-[220px]">
            <div className="text-xs text-gray-400 mb-2 font-medium">Canvas Size</div>
            {CANVAS_PRESETS.map((p) => (
              <button key={p.name} onClick={() => { resizeCanvas(p.w, p.h); setCustomW(String(p.w)); setCustomH(String(p.h)); setShowCanvasSize(false); }}
                className="w-full text-left px-2 py-1.5 text-xs hover:bg-white/10 text-gray-300 rounded transition-colors">
                {p.name}
              </button>
            ))}
            <div className="border-t border-white/10 mt-2 pt-2">
              <div className="flex items-center gap-2">
                <input type="number" value={customW} onChange={(e) => setCustomW(e.target.value)}
                  className="w-16 bg-white/5 border border-white/10 rounded px-2 py-1 text-xs text-gray-200" />
                <span className="text-gray-400 text-xs">×</span>
                <input type="number" value={customH} onChange={(e) => setCustomH(e.target.value)}
                  className="w-16 bg-white/5 border border-white/10 rounded px-2 py-1 text-xs text-gray-200" />
                <button onClick={() => { resizeCanvas(Number(customW), Number(customH)); setShowCanvasSize(false); }}
                  className="px-2 py-1 bg-indigo-600 hover:bg-indigo-500 rounded text-xs text-white transition-colors">
                  Set
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="ml-auto flex items-center gap-0.5">
        <Separator />
        {/* Export */}
        <div className="relative">
          <button onClick={() => setShowExport(!showExport)}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 rounded text-xs text-white font-medium transition-colors">
            <Download size={13} /> Export <ChevronDown size={10} />
          </button>
          {showExport && (
            <div className="absolute top-full right-0 mt-1 bg-[#16213e] border border-white/10 rounded-lg py-1 z-50 shadow-xl min-w-[150px]">
              <button onClick={() => { exportAsPNG(); setShowExport(false); }}
                className="w-full flex items-center gap-2 px-3 py-2 text-xs hover:bg-white/10 text-gray-300 transition-colors">
                <ImageDown size={13} /> Export PNG
              </button>
              <button onClick={() => { exportAsSVG(); setShowExport(false); }}
                className="w-full flex items-center gap-2 px-3 py-2 text-xs hover:bg-white/10 text-gray-300 transition-colors">
                <FileJson size={13} /> Export SVG
              </button>
              <button onClick={() => { exportAsJSON(); setShowExport(false); }}
                className="w-full flex items-center gap-2 px-3 py-2 text-xs hover:bg-white/10 text-gray-300 transition-colors">
                <FileJson size={13} /> Export JSON
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
