"use client";
import { useFabricEditor } from "@/hooks/useFabricEditor";
import {
  AlignLeft, AlignCenter, AlignRight, Bold, Italic, Underline,
  Strikethrough, FlipHorizontal2, FlipVertical2, Sliders
} from "lucide-react";

interface PropsPanelProps {
  editor: ReturnType<typeof useFabricEditor>;
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border-b border-white/10 py-3 px-3">
      <div className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-2">{title}</div>
      {children}
    </div>
  );
}

function InputRow({ label, value, onChange, type = "number", min, max, step = 1 }: {
  label: string;
  value: number | string;
  onChange: (v: number | string) => void;
  type?: string;
  min?: number;
  max?: number;
  step?: number;
}) {
  return (
    <div className="flex items-center justify-between gap-2 mb-1.5">
      <span className="text-xs text-gray-400 w-12 shrink-0">{label}</span>
      <input
        type={type}
        value={value}
        min={min}
        max={max}
        step={step}
        onChange={(e) => onChange(type === "number" ? Number(e.target.value) : e.target.value)}
        className="flex-1 bg-white/5 border border-white/10 rounded px-2 py-1 text-xs text-gray-200 focus:outline-none focus:border-indigo-400/50 w-0"
      />
    </div>
  );
}

function ColorInput({ label, value, onChange }: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex items-center gap-2 mb-1.5">
      <span className="text-xs text-gray-400 w-12 shrink-0">{label}</span>
      <div className="flex-1 flex items-center gap-1.5 bg-white/5 border border-white/10 rounded px-1.5 py-0.5">
        <input
          type="color"
          value={value.startsWith("#") ? value : "#6366f1"}
          onChange={(e) => onChange(e.target.value)}
          className="w-6 h-6 rounded cursor-pointer border-0 bg-transparent shrink-0"
        />
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="flex-1 bg-transparent text-xs text-gray-200 focus:outline-none w-0"
        />
      </div>
    </div>
  );
}

function SliderRow({ label, value, onChange, min = 0, max = 100, step = 1, unit = "" }: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
}) {
  return (
    <div className="mb-2">
      <div className="flex justify-between items-center mb-1">
        <span className="text-xs text-gray-400">{label}</span>
        <span className="text-xs text-gray-300 font-medium">{typeof value === "number" ? value.toFixed(step < 1 ? 2 : 0) : value}{unit}</span>
      </div>
      <input
        type="range" min={min} max={max} step={step} value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-indigo-500 h-1.5"
      />
    </div>
  );
}

export default function PropertiesPanel({ editor }: PropsPanelProps) {
  const { editorState, updateProperty, selectedObjects, FONTS } = editor;
  const hasSelection = selectedObjects.length > 0;

  const isText = selectedObjects.length === 1 &&
    (selectedObjects[0].type === "i-text" || selectedObjects[0].type === "textbox");

  return (
    <div className="w-[220px] shrink-0 bg-[#16213e] border-l border-white/10 flex flex-col overflow-y-auto">
      {!hasSelection ? (
        <div className="flex flex-col items-center justify-center h-full text-center p-6 gap-3">
          <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center">
            <Sliders size={20} className="text-gray-500" />
          </div>
          <p className="text-xs text-gray-500 leading-relaxed">Select an object to edit its properties</p>
        </div>
      ) : (
        <>
          {/* Position & Size */}
          <Section title="Position & Size">
            <div className="grid grid-cols-2 gap-1.5">
              <InputRow label="X" value={editorState.x} onChange={(v) => updateProperty("x", Number(v))} min={-9999} />
              <InputRow label="Y" value={editorState.y} onChange={(v) => updateProperty("y", Number(v))} min={-9999} />
              <InputRow label="W" value={editorState.width} onChange={(v) => updateProperty("width", Number(v))} min={1} />
              <InputRow label="H" value={editorState.height} onChange={(v) => updateProperty("height", Number(v))} min={1} />
            </div>
            <InputRow label="°" value={editorState.angle} onChange={(v) => updateProperty("angle", Number(v))} min={-360} max={360} />
            <div className="flex gap-2 mt-1">
              <button
                onClick={() => updateProperty("flipX", !editorState.flipX)}
                title="Flip Horizontal"
                className={`flex-1 flex items-center justify-center gap-1 py-1 rounded text-xs border transition-colors ${editorState.flipX ? "border-indigo-400 text-indigo-300 bg-indigo-500/10" : "border-white/10 text-gray-400 hover:text-gray-200 hover:border-white/20"}`}
              >
                <FlipHorizontal2 size={12} /> Flip X
              </button>
              <button
                onClick={() => updateProperty("flipY", !editorState.flipY)}
                title="Flip Vertical"
                className={`flex-1 flex items-center justify-center gap-1 py-1 rounded text-xs border transition-colors ${editorState.flipY ? "border-indigo-400 text-indigo-300 bg-indigo-500/10" : "border-white/10 text-gray-400 hover:text-gray-200 hover:border-white/20"}`}
              >
                <FlipVertical2 size={12} /> Flip Y
              </button>
            </div>
          </Section>

          {/* Fill & Stroke */}
          <Section title="Fill & Stroke">
            <ColorInput label="Fill" value={editorState.fillColor} onChange={(v) => updateProperty("fillColor", v)} />
            <ColorInput label="Stroke" value={editorState.strokeColor} onChange={(v) => updateProperty("strokeColor", v)} />
            <SliderRow label="Stroke Width" value={editorState.strokeWidth} onChange={(v) => updateProperty("strokeWidth", v)} min={0} max={50} />
          </Section>

          {/* Opacity */}
          <Section title="Opacity">
            <SliderRow
              label="Opacity"
              value={Math.round(editorState.opacity * 100)}
              onChange={(v) => updateProperty("opacity", v / 100)}
              min={0} max={100} unit="%"
            />
          </Section>

          {/* Shadow */}
          <Section title="Shadow">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-gray-400">Enable Shadow</span>
              <button
                onClick={() => updateProperty("shadow", !editorState.shadow)}
                className={`relative w-10 h-5 rounded-full transition-colors ${editorState.shadow ? "bg-indigo-500" : "bg-white/10"}`}
              >
                <span className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-transform ${editorState.shadow ? "translate-x-5" : "translate-x-0.5"}`} />
              </button>
            </div>
            {editorState.shadow && (
              <>
                <ColorInput label="Color" value={editorState.shadowColor} onChange={(v) => updateProperty("shadowColor", v)} />
                <SliderRow label="Blur" value={editorState.shadowBlur} onChange={(v) => updateProperty("shadowBlur", v)} min={0} max={50} />
                <div className="grid grid-cols-2 gap-1.5">
                  <InputRow label="Offset X" value={editorState.shadowOffsetX} onChange={(v) => updateProperty("shadowOffsetX", Number(v))} min={-100} max={100} />
                  <InputRow label="Offset Y" value={editorState.shadowOffsetY} onChange={(v) => updateProperty("shadowOffsetY", Number(v))} min={-100} max={100} />
                </div>
              </>
            )}
          </Section>

          {/* Text Properties */}
          {isText && (
            <Section title="Typography">
              <div className="mb-2">
                <div className="text-xs text-gray-400 mb-1">Font Family</div>
                <select
                  value={editorState.fontFamily}
                  onChange={(e) => updateProperty("fontFamily", e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded px-2 py-1.5 text-xs text-gray-200 focus:outline-none focus:border-indigo-400/50"
                >
                  {FONTS.map((f) => (
                    <option key={f} value={f} style={{ fontFamily: f }}>{f}</option>
                  ))}
                </select>
              </div>

              <InputRow
                label="Size"
                value={editorState.fontSize}
                onChange={(v) => updateProperty("fontSize", Number(v))}
                min={6} max={400}
              />

              <div className="flex items-center gap-1.5 mb-2">
                {[
                  { icon: <Bold size={13} />, key: "fontWeight", value: "bold", active: editorState.fontWeight === "bold" },
                  { icon: <Italic size={13} />, key: "fontStyle", value: "italic", active: editorState.fontStyle === "italic" },
                  { icon: <Underline size={13} />, key: "textDecoration", value: "underline", active: editorState.textDecoration === "underline" },
                  { icon: <Strikethrough size={13} />, key: "textDecoration", value: "line-through", active: editorState.textDecoration === "line-through" },
                ].map(({ icon, key, value, active }, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      if (key === "fontWeight") updateProperty("fontWeight", active ? "normal" : "bold");
                      else if (key === "fontStyle") updateProperty("fontStyle", active ? "normal" : "italic");
                      else updateProperty("textDecoration", active ? "" : value);
                    }}
                    className={`flex-1 flex items-center justify-center p-1.5 rounded border transition-colors ${active ? "border-indigo-400 bg-indigo-500/20 text-indigo-300" : "border-white/10 text-gray-400 hover:text-gray-200 hover:border-white/20"}`}
                  >
                    {icon}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-1.5">
                {[
                  { icon: <AlignLeft size={13} />, value: "left" },
                  { icon: <AlignCenter size={13} />, value: "center" },
                  { icon: <AlignRight size={13} />, value: "right" },
                ].map(({ icon, value }) => (
                  <button
                    key={value}
                    onClick={() => updateProperty("textAlign", value)}
                    className={`flex-1 flex items-center justify-center p-1.5 rounded border transition-colors ${editorState.textAlign === value ? "border-indigo-400 bg-indigo-500/20 text-indigo-300" : "border-white/10 text-gray-400 hover:text-gray-200 hover:border-white/20"}`}
                  >
                    {icon}
                  </button>
                ))}
              </div>
            </Section>
          )}
        </>
      )}
    </div>
  );
}
