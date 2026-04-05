"use client";
import { useState, useRef } from "react";
import { ActiveTool, useFabricEditor } from "@/hooks/useFabricEditor";
import {
  Square, Circle, Triangle, Minus, Star, MousePointer2,
  Type, Image as ImageIcon, PenTool, ChevronRight,
  ArrowRight, Palette, Sliders
} from "lucide-react";
import * as fabric from "fabric";

interface LeftPanelProps {
  editor: ReturnType<typeof useFabricEditor>;
}

const SHAPE_COLORS = [
  "#6366f1","#8b5cf6","#ec4899","#ef4444","#f97316",
  "#eab308","#22c55e","#14b8a6","#3b82f6","#06b6d4",
  "#64748b","#1e293b","#ffffff","#000000","#d1d5db",
];

const GRADIENT_PRESETS = [
  { name: "Sunset", colors: ["#f97316", "#ec4899"] },
  { name: "Ocean", colors: ["#06b6d4", "#3b82f6"] },
  { name: "Forest", colors: ["#22c55e", "#14b8a6"] },
  { name: "Lavender", colors: ["#8b5cf6", "#6366f1"] },
  { name: "Warm", colors: ["#eab308", "#ef4444"] },
  { name: "Night", colors: ["#1e293b", "#6366f1"] },
];

const TEXT_PRESETS = [
  { label: "Heading", size: 48, weight: "bold" },
  { label: "Subheading", size: 32, weight: "600" },
  { label: "Body", size: 20, weight: "normal" },
  { label: "Caption", size: 14, weight: "normal" },
];

const BACKGROUND_COLORS = [
  "#ffffff","#1a1a2e","#f8fafc","#0f172a","#fef3c7",
  "#ecfdf5","#eff6ff","#fdf4ff","#fff7ed","#f0fdf4",
  "#18181b","#27272a","#f1f5f9","#e2e8f0","#cbd5e1",
];

type TabId = "shapes" | "text" | "image" | "draw" | "bg";

export default function LeftPanel({ editor }: LeftPanelProps) {
  const { activeTool, setActiveTool, addShape, addText, addImage,
    updateBackground, canvasBackground, isDrawingMode,
    brushSize, brushColor, updateBrush, editorState } = editor;

  const [activeTab, setActiveTab] = useState<TabId>("shapes");
  const [drawTool, setDrawTool] = useState<"pencil" | "spray">("pencil");
  const fileInput = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    editor.addImage(url, file.name);
    e.target.value = "";
  };

  const applyGradient = (colors: string[]) => {
    const canvas = editor.fabricRef.current;
    if (!canvas) return;
    const active = canvas.getActiveObjects();
    if (active.length === 0) return;
    active.forEach((obj) => {
      const w = obj.width || 100;
      const h = obj.height || 100;
      const grad = new fabric.Gradient({
        type: "linear",
        coords: { x1: 0, y1: 0, x2: w, y2: h },
        colorStops: [
          { offset: 0, color: colors[0] },
          { offset: 1, color: colors[1] },
        ],
      });
      obj.set("fill", grad);
    });
    canvas.renderAll();
  };

  const TABS: { id: TabId; label: string; icon: React.ReactNode }[] = [
    { id: "shapes", label: "Shapes", icon: <Square size={16} /> },
    { id: "text", label: "Text", icon: <Type size={16} /> },
    { id: "image", label: "Image", icon: <ImageIcon size={16} /> },
    { id: "draw", label: "Draw", icon: <PenTool size={16} /> },
    { id: "bg", label: "BG", icon: <Palette size={16} /> },
  ];

  return (
    <div className="w-[220px] shrink-0 bg-[#16213e] border-r border-white/10 flex flex-col overflow-hidden">
      <input ref={fileInput} type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />

      {/* Tab bar */}
      <div className="flex border-b border-white/10">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            title={tab.label}
            className={`flex-1 flex flex-col items-center py-2 gap-0.5 text-[10px] transition-colors ${activeTab === tab.id
              ? "text-indigo-300 border-b-2 border-indigo-400"
              : "text-gray-400 hover:text-gray-200 border-b-2 border-transparent"
              }`}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-4">
        {/* SHAPES TAB */}
        {activeTab === "shapes" && (
          <div className="space-y-3">
            <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Basic Shapes</div>
            <div className="grid grid-cols-3 gap-2">
              {[
                { tool: "select" as ActiveTool, icon: <MousePointer2 size={20} />, label: "Select" },
                { tool: "rect" as ActiveTool, icon: <Square size={20} />, label: "Rect" },
                { tool: "circle" as ActiveTool, icon: <Circle size={20} />, label: "Circle" },
                { tool: "triangle" as ActiveTool, icon: <Triangle size={20} />, label: "Triangle" },
                { tool: "line" as ActiveTool, icon: <Minus size={20} />, label: "Line" },
                { tool: "arrow" as ActiveTool, icon: <ArrowRight size={20} />, label: "Arrow" },
                { tool: "star" as ActiveTool, icon: <Star size={20} />, label: "Star" },
              ].map(({ tool, icon, label }) => (
                <button
                  key={tool}
                  onClick={() => {
                    if (tool === "select") {
                      setActiveTool("select");
                    } else {
                      setActiveTool(tool);
                      addShape(tool);
                    }
                  }}
                  className={`flex flex-col items-center justify-center gap-1 p-2 rounded-lg border transition-all text-[10px] ${activeTool === tool
                    ? "border-indigo-400 bg-indigo-500/20 text-indigo-300"
                    : "border-white/10 hover:border-white/20 hover:bg-white/5 text-gray-400 hover:text-gray-200"
                    }`}
                >
                  {icon}
                  <span>{label}</span>
                </button>
              ))}
            </div>

            <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mt-2">Quick Colors</div>
            <div className="grid grid-cols-5 gap-1.5">
              {SHAPE_COLORS.map((color) => (
                <button
                  key={color}
                  onClick={() => editor.updateProperty("fillColor", color)}
                  title={color}
                  className="aspect-square rounded-md border-2 transition-transform hover:scale-110 hover:border-white/50 border-transparent"
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>

            <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Gradients</div>
            <div className="grid grid-cols-3 gap-1.5">
              {GRADIENT_PRESETS.map((g) => (
                <button
                  key={g.name}
                  onClick={() => applyGradient(g.colors)}
                  title={g.name}
                  className="aspect-video rounded-md border border-white/10 hover:border-white/30 transition-all hover:scale-105"
                  style={{ background: `linear-gradient(135deg, ${g.colors[0]}, ${g.colors[1]})` }}
                />
              ))}
            </div>
          </div>
        )}

        {/* TEXT TAB */}
        {activeTab === "text" && (
          <div className="space-y-3">
            <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Add Text</div>
            <div className="space-y-2">
              {TEXT_PRESETS.map((preset) => (
                <button
                  key={preset.label}
                  onClick={() => addText(preset.label)}
                  className="w-full text-left px-3 py-2 rounded-lg border border-white/10 hover:border-white/20 hover:bg-white/5 transition-all group"
                  style={{ fontSize: Math.min(preset.size * 0.35, 18), fontWeight: preset.weight }}
                >
                  <span className="text-gray-200 group-hover:text-white transition-colors">{preset.label}</span>
                </button>
              ))}
            </div>

            <button
              onClick={() => addText("Click to edit text")}
              className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg bg-indigo-600/20 border border-indigo-500/30 hover:bg-indigo-600/30 transition-all text-indigo-300 text-sm font-medium"
            >
              <Type size={16} /> Add Text Box
            </button>

            <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Colors</div>
            <div className="grid grid-cols-5 gap-1.5">
              {SHAPE_COLORS.map((color) => (
                <button
                  key={color}
                  onClick={() => editor.updateProperty("fillColor", color)}
                  className="aspect-square rounded-md border-2 transition-transform hover:scale-110 hover:border-white/50 border-transparent"
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </div>
        )}

        {/* IMAGE TAB */}
        {activeTab === "image" && (
          <div className="space-y-3">
            <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Upload Image</div>
            <button
              onClick={() => fileInput.current?.click()}
              className="w-full flex flex-col items-center justify-center gap-2 px-3 py-8 rounded-xl border-2 border-dashed border-white/20 hover:border-indigo-400/50 hover:bg-indigo-500/5 transition-all text-gray-400 hover:text-indigo-300 cursor-pointer"
            >
              <ImageIcon size={32} className="opacity-60" />
              <span className="text-sm font-medium">Click to upload</span>
              <span className="text-xs opacity-60">or drag & drop</span>
            </button>
            <p className="text-xs text-gray-500 text-center">PNG, JPG, GIF, SVG, WebP</p>

            <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mt-2">From URL</div>
            <div className="flex gap-2">
              <input
                id="imgUrlInput"
                type="text"
                placeholder="Paste image URL..."
                className="flex-1 bg-white/5 border border-white/10 rounded-lg px-2 py-1.5 text-xs text-gray-200 placeholder-gray-500 focus:outline-none focus:border-indigo-400/50"
              />
              <button
                onClick={() => {
                  const input = document.getElementById("imgUrlInput") as HTMLInputElement;
                  if (input?.value) { addImage(input.value); input.value = ""; }
                }}
                className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 rounded-lg text-xs text-white transition-colors"
              >
                Add
              </button>
            </div>
          </div>
        )}

        {/* DRAW TAB */}
        {activeTab === "draw" && (
          <div className="space-y-3">
            <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Drawing Mode</div>
            <button
              onClick={() => setActiveTool(activeTool === "draw" ? "select" : "draw")}
              className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-lg border transition-all text-sm font-medium ${activeTool === "draw"
                ? "bg-indigo-600/30 border-indigo-400 text-indigo-300"
                : "border-white/10 hover:border-white/20 hover:bg-white/5 text-gray-300"
                }`}
            >
              <PenTool size={16} />
              {activeTool === "draw" ? "Drawing Active" : "Enable Drawing"}
            </button>

            <div>
              <div className="flex justify-between items-center mb-1">
                <span className="text-xs text-gray-400">Brush Size</span>
                <span className="text-xs text-gray-300 font-medium">{brushSize}px</span>
              </div>
              <input
                type="range" min="1" max="80" value={brushSize}
                onChange={(e) => updateBrush(Number(e.target.value))}
                className="w-full accent-indigo-500 h-1.5"
              />
            </div>

            <div>
              <div className="text-xs text-gray-400 mb-1.5">Brush Color</div>
              <input
                type="color"
                value={brushColor}
                onChange={(e) => updateBrush(undefined, e.target.value)}
                className="w-full h-9 rounded-lg border border-white/10 cursor-pointer bg-transparent"
              />
            </div>

            <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Quick Colors</div>
            <div className="grid grid-cols-5 gap-1.5">
              {SHAPE_COLORS.map((color) => (
                <button
                  key={color}
                  onClick={() => updateBrush(undefined, color)}
                  className={`aspect-square rounded-md border-2 transition-transform hover:scale-110 ${brushColor === color ? "border-indigo-400 scale-110" : "border-transparent hover:border-white/50"}`}
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>

            <div className="text-xs text-gray-400 mt-2">Tip: Press <kbd className="px-1 py-0.5 bg-white/10 rounded text-xs">Esc</kbd> to exit drawing mode</div>
          </div>
        )}

        {/* BACKGROUND TAB */}
        {activeTab === "bg" && (
          <div className="space-y-3">
            <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Canvas Background</div>

            <div>
              <div className="text-xs text-gray-400 mb-1.5">Custom Color</div>
              <input
                type="color"
                value={canvasBackground}
                onChange={(e) => updateBackground(e.target.value)}
                className="w-full h-9 rounded-lg border border-white/10 cursor-pointer bg-transparent"
              />
            </div>

            <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Presets</div>
            <div className="grid grid-cols-5 gap-1.5">
              {BACKGROUND_COLORS.map((color) => (
                <button
                  key={color}
                  onClick={() => updateBackground(color)}
                  title={color}
                  className={`aspect-square rounded-md border-2 transition-transform hover:scale-110 ${canvasBackground === color ? "border-indigo-400 scale-110" : "border-white/10 hover:border-white/30"}`}
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>

            <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Gradient BG</div>
            <div className="grid grid-cols-2 gap-2">
              {GRADIENT_PRESETS.map((g) => (
                <button
                  key={g.name}
                  onClick={() => updateBackground(`linear-gradient(135deg, ${g.colors[0]}, ${g.colors[1]})`)}
                  title={g.name}
                  className="aspect-video rounded-lg border border-white/10 hover:border-white/30 transition-all hover:scale-105"
                  style={{ background: `linear-gradient(135deg, ${g.colors[0]}, ${g.colors[1]})` }}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
