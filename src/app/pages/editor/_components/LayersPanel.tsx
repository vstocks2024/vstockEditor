"use client";
import { useState } from "react";
import { LayerItem, useFabricEditor } from "@/hooks/useFabricEditor";
import {
  Eye, EyeOff, Lock, Unlock, ChevronUp, ChevronDown,
  Square, Circle, Triangle, Minus, Type, Image, Layers,
  Pencil, Pentagon, Check, X
} from "lucide-react";

interface LayersPanelProps {
  editor: ReturnType<typeof useFabricEditor>;
}

function getTypeIcon(type: string) {
  switch (type) {
    case "rect": return <Square size={12} />;
    case "circle": return <Circle size={12} />;
    case "triangle": return <Triangle size={12} />;
    case "line": return <Minus size={12} />;
    case "i-text":
    case "textbox": return <Type size={12} />;
    case "image": return <Image size={12} />;
    case "path": return <Pencil size={12} />;
    case "polygon": return <Pentagon size={12} />;
    case "group": return <Layers size={12} />;
    default: return <Square size={12} />;
  }
}

function LayerRow({
  layer,
  isSelected,
  onSelect,
  onToggleVisibility,
  onToggleLock,
  onRename,
}: {
  layer: LayerItem;
  isSelected: boolean;
  onSelect: () => void;
  onToggleVisibility: () => void;
  onToggleLock: () => void;
  onRename: (name: string) => void;
}) {
  const [isRenaming, setIsRenaming] = useState(false);
  const [tempName, setTempName] = useState(layer.name);

  const confirmRename = () => {
    if (tempName.trim()) onRename(tempName.trim());
    setIsRenaming(false);
  };

  return (
    <div
      onClick={onSelect}
      className={`flex items-center gap-1.5 px-2 py-1.5 cursor-pointer transition-colors group rounded mx-1 ${isSelected ? "bg-indigo-500/20 border border-indigo-500/40" : "hover:bg-white/5 border border-transparent"}`}
    >
      <span className={`shrink-0 ${isSelected ? "text-indigo-300" : "text-gray-500"}`}>
        {getTypeIcon(layer.type)}
      </span>

      {isRenaming ? (
        <div className="flex-1 flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
          <input
            autoFocus
            value={tempName}
            onChange={(e) => setTempName(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter") confirmRename(); if (e.key === "Escape") setIsRenaming(false); }}
            className="flex-1 bg-white/10 border border-indigo-400/50 rounded px-1.5 py-0.5 text-xs text-white outline-none w-0"
          />
          <button onClick={confirmRename} className="text-green-400 hover:text-green-300"><Check size={11} /></button>
          <button onClick={() => setIsRenaming(false)} className="text-red-400 hover:text-red-300"><X size={11} /></button>
        </div>
      ) : (
        <span
          className={`flex-1 text-xs truncate ${isSelected ? "text-white" : "text-gray-300"} ${!layer.visible ? "opacity-40" : ""}`}
          onDoubleClick={(e) => { e.stopPropagation(); setIsRenaming(true); setTempName(layer.name); }}
          title={layer.name}
        >
          {layer.name}
        </span>
      )}

      <div className="flex items-center gap-0.5 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          onClick={(e) => { e.stopPropagation(); onToggleVisibility(); }}
          title={layer.visible ? "Hide" : "Show"}
          className="p-0.5 rounded hover:bg-white/10 text-gray-400 hover:text-gray-200 transition-colors"
        >
          {layer.visible ? <Eye size={11} /> : <EyeOff size={11} />}
        </button>
        <button
          onClick={(e) => { e.stopPropagation(); onToggleLock(); }}
          title={layer.locked ? "Unlock" : "Lock"}
          className="p-0.5 rounded hover:bg-white/10 text-gray-400 hover:text-gray-200 transition-colors"
        >
          {layer.locked ? <Lock size={11} /> : <Unlock size={11} />}
        </button>
      </div>
    </div>
  );
}

export default function LayersPanel({ editor }: LayersPanelProps) {
  const {
    layers, selectedObjects, selectLayerObject, toggleVisibility,
    lockObject, renameObject, bringForward, sendBackward,
    bringToFront, sendToBack, deleteSelected, fabricRef
  } = editor;

  const selectedIds = new Set(selectedObjects.map((o) => (o as any).id));

  return (
    <div className="w-[200px] shrink-0 bg-[#16213e] border-r border-white/10 flex flex-col overflow-hidden">
      <div className="flex items-center justify-between px-3 py-2 border-b border-white/10">
        <span className="text-xs font-semibold text-gray-300 flex items-center gap-1.5">
          <Layers size={13} /> Layers
        </span>
        <span className="text-xs text-gray-500">{layers.length}</span>
      </div>

      {layers.length === 0 ? (
        <div className="flex flex-col items-center justify-center flex-1 text-center p-4 gap-2">
          <Layers size={20} className="text-gray-600" />
          <p className="text-xs text-gray-500">No layers yet.<br />Add shapes to see them here.</p>
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto py-1 space-y-0.5">
          {layers.map((layer) => (
            <LayerRow
              key={layer.id}
              layer={layer}
              isSelected={selectedIds.has(layer.id)}
              onSelect={() => selectLayerObject(layer.object)}
              onToggleVisibility={() => toggleVisibility(layer.object)}
              onToggleLock={() => lockObject(layer.object)}
              onRename={(name) => renameObject(layer.object, name)}
            />
          ))}
        </div>
      )}

      {/* Layer actions */}
      {selectedObjects.length > 0 && (
        <div className="border-t border-white/10 p-2">
          <div className="grid grid-cols-4 gap-1">
            {[
              { icon: <ChevronUp size={12} />, action: bringForward, title: "Bring Forward" },
              { icon: <ChevronDown size={12} />, action: sendBackward, title: "Send Backward" },
              { icon: <span className="text-[10px] font-bold">↑↑</span>, action: bringToFront, title: "Bring to Front" },
              { icon: <span className="text-[10px] font-bold">↓↓</span>, action: sendToBack, title: "Send to Back" },
            ].map(({ icon, action, title }, i) => (
              <button
                key={i}
                onClick={action}
                title={title}
                className="flex items-center justify-center p-1.5 rounded border border-white/10 hover:bg-white/5 text-gray-400 hover:text-gray-200 transition-colors"
              >
                {icon}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
