"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import * as fabric from "fabric";

export type ActiveTool =
  | "select"
  | "rect"
  | "circle"
  | "triangle"
  | "line"
  | "arrow"
  | "star"
  | "text"
  | "draw"
  | "image"
  | "pan";

export interface LayerItem {
  id: string;
  name: string;
  type: string;
  visible: boolean;
  locked: boolean;
  object: fabric.FabricObject;
}

export interface EditorState {
  fillColor: string;
  strokeColor: string;
  strokeWidth: number;
  opacity: number;
  fontSize: number;
  fontFamily: string;
  fontWeight: string;
  fontStyle: string;
  textAlign: string;
  textDecoration: string;
  shadow: boolean;
  shadowColor: string;
  shadowBlur: number;
  shadowOffsetX: number;
  shadowOffsetY: number;
  x: number;
  y: number;
  width: number;
  height: number;
  angle: number;
  scaleX: number;
  scaleY: number;
  flipX: boolean;
  flipY: boolean;
}

const DEFAULT_STATE: EditorState = {
  fillColor: "#6366f1",
  strokeColor: "#000000",
  strokeWidth: 0,
  opacity: 1,
  fontSize: 32,
  fontFamily: "Arial",
  fontWeight: "normal",
  fontStyle: "normal",
  textAlign: "left",
  textDecoration: "",
  shadow: false,
  shadowColor: "rgba(0,0,0,0.3)",
  shadowBlur: 10,
  shadowOffsetX: 5,
  shadowOffsetY: 5,
  x: 0,
  y: 0,
  width: 100,
  height: 100,
  angle: 0,
  scaleX: 1,
  scaleY: 1,
  flipX: false,
  flipY: false,
};

const FONTS = [
  "Arial", "Arial Black", "Comic Sans MS", "Courier New",
  "Georgia", "Helvetica", "Impact", "Palatino Linotype",
  "Tahoma", "Times New Roman", "Trebuchet MS", "Verdana",
  "Open Sans", "Roboto", "Lato", "Montserrat", "Oswald",
];

export function useFabricEditor() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const fabricRef = useRef<fabric.Canvas | null>(null);
  const undoStack = useRef<string[]>([]);
  const redoStack = useRef<string[]>([]);
  const isSavingHistory = useRef(false);
  const clipboard = useRef<fabric.FabricObject | null>(null);
  const isDrawingArrow = useRef(false);
  const arrowStart = useRef<{ x: number; y: number } | null>(null);

  const [activeTool, setActiveToolState] = useState<ActiveTool>("select");
  const [selectedObjects, setSelectedObjects] = useState<fabric.FabricObject[]>([]);
  const [layers, setLayers] = useState<LayerItem[]>([]);
  const [canvasBackground, setCanvasBg] = useState("#ffffff");
  const [zoom, setZoom] = useState(1);
  const [canvasSize, setCanvasSize] = useState({ width: 1200, height: 800 });
  const [editorState, setEditorState] = useState<EditorState>(DEFAULT_STATE);
  const [isDrawingMode, setIsDrawingMode] = useState(false);
  const [brushSize, setBrushSize] = useState(8);
  const [brushColor, setBrushColor] = useState("#000000");
  const [showGrid, setShowGrid] = useState(false);
  const [snapToGrid, setSnapToGrid] = useState(false);
  const gridLines = useRef<fabric.Line[]>([]);

  const getObjectName = (obj: fabric.FabricObject, index: number): string => {
    const type = obj.type || "object";
    const map: Record<string, string> = {
      rect: "Rectangle",
      circle: "Circle",
      triangle: "Triangle",
      line: "Line",
      "i-text": "Text",
      textbox: "Textbox",
      image: "Image",
      path: "Path",
      polygon: "Polygon",
      group: "Group",
    };
    return (obj as any).customName || `${map[type] || type} ${index + 1}`;
  };

  const refreshLayers = useCallback(() => {
    const canvas = fabricRef.current;
    if (!canvas) return;
    const objs = canvas.getObjects().filter((o) => !(o as any)._isGridLine);
    const items: LayerItem[] = objs
      .slice()
      .reverse()
      .map((obj, i) => ({
        id: (obj as any).id || `obj-${i}`,
        name: getObjectName(obj, objs.indexOf(obj)),
        type: obj.type || "object",
        visible: obj.visible !== false,
        locked: !(obj.selectable !== false),
        object: obj,
      }));
    setLayers(items);
  }, []);

  const saveHistory = useCallback(() => {
    const canvas = fabricRef.current;
    if (!canvas || isSavingHistory.current) return;
    isSavingHistory.current = true;
    const json = JSON.stringify(canvas.toJSON(["id", "customName", "_isGridLine"]));
    undoStack.current.push(json);
    if (undoStack.current.length > 60) undoStack.current.shift();
    redoStack.current = [];
    isSavingHistory.current = false;
  }, []);

  const syncEditorState = useCallback((objs: fabric.FabricObject[]) => {
    if (objs.length === 0) return;
    const obj = objs[0];
    const iText = obj as fabric.IText;
    setEditorState((prev) => ({
      ...prev,
      fillColor: (obj.fill as string) || "#6366f1",
      strokeColor: (obj.stroke as string) || "#000000",
      strokeWidth: obj.strokeWidth ?? 0,
      opacity: obj.opacity ?? 1,
      x: Math.round(obj.left ?? 0),
      y: Math.round(obj.top ?? 0),
      width: Math.round((obj.width ?? 100) * (obj.scaleX ?? 1)),
      height: Math.round((obj.height ?? 100) * (obj.scaleY ?? 1)),
      angle: Math.round(obj.angle ?? 0),
      scaleX: obj.scaleX ?? 1,
      scaleY: obj.scaleY ?? 1,
      flipX: obj.flipX ?? false,
      flipY: obj.flipY ?? false,
      fontSize: iText.fontSize ?? 32,
      fontFamily: iText.fontFamily ?? "Arial",
      fontWeight: String(iText.fontWeight ?? "normal"),
      fontStyle: String(iText.fontStyle ?? "normal"),
      textAlign: iText.textAlign ?? "left",
      textDecoration: iText.underline ? "underline" : iText.linethrough ? "line-through" : "",
      shadow: !!obj.shadow,
      shadowColor: (obj.shadow as any)?.color ?? "rgba(0,0,0,0.3)",
      shadowBlur: (obj.shadow as any)?.blur ?? 10,
      shadowOffsetX: (obj.shadow as any)?.offsetX ?? 5,
      shadowOffsetY: (obj.shadow as any)?.offsetY ?? 5,
    }));
  }, []);

  const drawGrid = useCallback(() => {
    const canvas = fabricRef.current;
    if (!canvas) return;
    gridLines.current.forEach((l) => canvas.remove(l));
    gridLines.current = [];
    if (!showGrid) { canvas.renderAll(); return; }
    const step = 40;
    const w = canvas.width!;
    const h = canvas.height!;
    for (let x = 0; x <= w; x += step) {
      const line = new fabric.Line([x, 0, x, h], {
        stroke: "#ddd", strokeWidth: 1, selectable: false, evented: false,
        strokeDashArray: [3, 3],
      });
      (line as any)._isGridLine = true;
      canvas.add(line);
      canvas.sendObjectToBack(line);
      gridLines.current.push(line);
    }
    for (let y = 0; y <= h; y += step) {
      const line = new fabric.Line([0, y, w, y], {
        stroke: "#ddd", strokeWidth: 1, selectable: false, evented: false,
        strokeDashArray: [3, 3],
      });
      (line as any)._isGridLine = true;
      canvas.add(line);
      canvas.sendObjectToBack(line);
      gridLines.current.push(line);
    }
    canvas.renderAll();
  }, [showGrid]);

  useEffect(() => { drawGrid(); }, [drawGrid, showGrid]);

  const setActiveTool = useCallback((tool: ActiveTool) => {
    const canvas = fabricRef.current;
    if (!canvas) return;
    setActiveToolState(tool);
    if (tool === "draw") {
      canvas.isDrawingMode = true;
      setIsDrawingMode(true);
      if (canvas.freeDrawingBrush) {
        canvas.freeDrawingBrush.color = brushColor;
        canvas.freeDrawingBrush.width = brushSize;
      }
    } else {
      canvas.isDrawingMode = false;
      setIsDrawingMode(false);
    }
    if (tool === "pan") {
      canvas.selection = false;
      canvas.defaultCursor = "grab";
    } else {
      canvas.selection = true;
      canvas.defaultCursor = "default";
    }
  }, [brushColor, brushSize]);

  const addShape = useCallback((type: ActiveTool) => {
    const canvas = fabricRef.current;
    if (!canvas) return;
    const center = { x: canvas.width! / 2, y: canvas.height! / 2 };
    let obj: fabric.FabricObject | null = null;

    const common = {
      left: center.x - 60,
      top: center.y - 60,
      fill: editorState.fillColor,
      stroke: editorState.strokeWidth > 0 ? editorState.strokeColor : "transparent",
      strokeWidth: editorState.strokeWidth,
    };

    switch (type) {
      case "rect":
        obj = new fabric.Rect({ ...common, width: 120, height: 120, rx: 0, ry: 0 });
        break;
      case "circle":
        obj = new fabric.Circle({ ...common, radius: 60, left: center.x - 60, top: center.y - 60 });
        break;
      case "triangle":
        obj = new fabric.Triangle({ ...common, width: 120, height: 120 });
        break;
      case "line":
        obj = new fabric.Line([center.x - 80, center.y, center.x + 80, center.y], {
          stroke: editorState.strokeColor || "#000000", strokeWidth: 3,
          selectable: true,
        });
        break;
      case "star": {
        const pts: { x: number; y: number }[] = [];
        const outerR = 70, innerR = 30, numPoints = 5;
        for (let i = 0; i < numPoints * 2; i++) {
          const r = i % 2 === 0 ? outerR : innerR;
          const angle = (Math.PI / numPoints) * i - Math.PI / 2;
          pts.push({ x: center.x + r * Math.cos(angle), y: center.y + r * Math.sin(angle) });
        }
        obj = new fabric.Polygon(pts, { ...common, left: center.x - outerR, top: center.y - outerR });
        break;
      }
      case "arrow": {
        obj = new fabric.Line([center.x - 80, center.y, center.x + 80, center.y], {
          stroke: editorState.strokeColor || "#000000",
          strokeWidth: 3,
          selectable: true,
        });
        break;
      }
      default: break;
    }
    if (obj) {
      (obj as any).id = `obj-${Date.now()}`;
      canvas.add(obj);
      canvas.setActiveObject(obj);
      saveHistory();
      refreshLayers();
      setActiveTool("select");
    }
  }, [editorState.fillColor, editorState.strokeColor, editorState.strokeWidth, saveHistory, refreshLayers, setActiveTool]);

  const addText = useCallback((content = "Double-click to edit") => {
    const canvas = fabricRef.current;
    if (!canvas) return;
    const text = new fabric.IText(content, {
      left: canvas.width! / 2 - 120,
      top: canvas.height! / 2 - 20,
      fontSize: editorState.fontSize,
      fontFamily: editorState.fontFamily,
      fill: editorState.fillColor,
      editable: true,
    });
    (text as any).id = `obj-${Date.now()}`;
    canvas.add(text);
    canvas.setActiveObject(text);
    saveHistory();
    refreshLayers();
    setActiveTool("select");
  }, [editorState.fillColor, editorState.fontSize, editorState.fontFamily, saveHistory, refreshLayers, setActiveTool]);

  const addImage = useCallback((url: string, name?: string) => {
    const canvas = fabricRef.current;
    if (!canvas) return;
    fabric.FabricImage.fromURL(url, { crossOrigin: "anonymous" }).then((img) => {
      const maxW = canvas.width! * 0.5;
      const maxH = canvas.height! * 0.5;
      const scaleX = maxW / (img.width || maxW);
      const scaleY = maxH / (img.height || maxH);
      const scale = Math.min(scaleX, scaleY, 1);
      img.set({
        left: canvas.width! / 2 - ((img.width || 100) * scale) / 2,
        top: canvas.height! / 2 - ((img.height || 100) * scale) / 2,
        scaleX: scale,
        scaleY: scale,
      });
      (img as any).id = `obj-${Date.now()}`;
      (img as any).customName = name || "Image";
      canvas.add(img);
      canvas.setActiveObject(img);
      saveHistory();
      refreshLayers();
    });
  }, [saveHistory, refreshLayers]);

  const updateProperty = useCallback(
    <K extends keyof EditorState>(key: K, value: EditorState[K]) => {
      const canvas = fabricRef.current;
      if (!canvas) return;
      const active = canvas.getActiveObjects();
      if (active.length === 0) {
        setEditorState((prev) => ({ ...prev, [key]: value }));
        return;
      }
      active.forEach((obj) => {
        switch (key) {
          case "fillColor": obj.set("fill", value as string); break;
          case "strokeColor": obj.set("stroke", value as string); break;
          case "strokeWidth": obj.set("strokeWidth", value as number); break;
          case "opacity": obj.set("opacity", value as number); break;
          case "x": obj.set("left", value as number); break;
          case "y": obj.set("top", value as number); break;
          case "width": obj.set("scaleX", (value as number) / (obj.width || 1)); break;
          case "height": obj.set("scaleY", (value as number) / (obj.height || 1)); break;
          case "angle": obj.set("angle", value as number); break;
          case "flipX": obj.set("flipX", value as boolean); break;
          case "flipY": obj.set("flipY", value as boolean); break;
          case "fontSize": (obj as fabric.IText).set("fontSize", value as number); break;
          case "fontFamily": (obj as fabric.IText).set("fontFamily", value as string); break;
          case "fontWeight": (obj as fabric.IText).set("fontWeight", value as string); break;
          case "fontStyle": (obj as fabric.IText).set("fontStyle", value as string); break;
          case "textAlign": (obj as fabric.IText).set("textAlign", value as string); break;
          case "textDecoration":
            (obj as fabric.IText).set("underline", value === "underline");
            (obj as fabric.IText).set("linethrough", value === "line-through");
            break;
          case "shadow":
            if (value) {
              obj.set("shadow", new fabric.Shadow({
                color: editorState.shadowColor,
                blur: editorState.shadowBlur,
                offsetX: editorState.shadowOffsetX,
                offsetY: editorState.shadowOffsetY,
              }));
            } else {
              obj.set("shadow", null);
            }
            break;
          case "shadowColor":
          case "shadowBlur":
          case "shadowOffsetX":
          case "shadowOffsetY":
            if (obj.shadow) {
              (obj.shadow as fabric.Shadow).color = key === "shadowColor" ? (value as string) : editorState.shadowColor;
              (obj.shadow as fabric.Shadow).blur = key === "shadowBlur" ? (value as number) : editorState.shadowBlur;
              (obj.shadow as fabric.Shadow).offsetX = key === "shadowOffsetX" ? (value as number) : editorState.shadowOffsetX;
              (obj.shadow as fabric.Shadow).offsetY = key === "shadowOffsetY" ? (value as number) : editorState.shadowOffsetY;
            }
            break;
        }
        obj.setCoords();
      });
      canvas.renderAll();
      setEditorState((prev) => ({ ...prev, [key]: value }));
      saveHistory();
      refreshLayers();
    },
    [editorState, saveHistory, refreshLayers]
  );

  const updateBackground = useCallback((color: string) => {
    const canvas = fabricRef.current;
    if (!canvas) return;
    canvas.backgroundColor = color;
    canvas.renderAll();
    setCanvasBg(color);
    saveHistory();
  }, [saveHistory]);

  const undo = useCallback(() => {
    const canvas = fabricRef.current;
    if (!canvas || undoStack.current.length === 0) return;
    const current = JSON.stringify(canvas.toJSON(["id", "customName", "_isGridLine"]));
    redoStack.current.push(current);
    const prev = undoStack.current.pop()!;
    isSavingHistory.current = true;
    canvas.loadFromJSON(JSON.parse(prev)).then(() => {
      canvas.renderAll();
      isSavingHistory.current = false;
      refreshLayers();
    });
  }, [refreshLayers]);

  const redo = useCallback(() => {
    const canvas = fabricRef.current;
    if (!canvas || redoStack.current.length === 0) return;
    const current = JSON.stringify(canvas.toJSON(["id", "customName", "_isGridLine"]));
    undoStack.current.push(current);
    const next = redoStack.current.pop()!;
    isSavingHistory.current = true;
    canvas.loadFromJSON(JSON.parse(next)).then(() => {
      canvas.renderAll();
      isSavingHistory.current = false;
      refreshLayers();
    });
  }, [refreshLayers]);

  const copyObject = useCallback(async () => {
    const canvas = fabricRef.current;
    if (!canvas) return;
    const active = canvas.getActiveObject();
    if (!active) return;
    clipboard.current = await active.clone();
  }, []);

  const pasteObject = useCallback(async () => {
    const canvas = fabricRef.current;
    if (!canvas || !clipboard.current) return;
    const cloned = await clipboard.current.clone();
    cloned.set({ left: (cloned.left ?? 0) + 20, top: (cloned.top ?? 0) + 20 });
    (cloned as any).id = `obj-${Date.now()}`;
    canvas.add(cloned);
    canvas.setActiveObject(cloned);
    clipboard.current = cloned;
    saveHistory();
    refreshLayers();
  }, [saveHistory, refreshLayers]);

  const deleteSelected = useCallback(() => {
    const canvas = fabricRef.current;
    if (!canvas) return;
    const active = canvas.getActiveObjects();
    if (active.length === 0) return;
    active.forEach((obj) => canvas.remove(obj));
    canvas.discardActiveObject();
    canvas.renderAll();
    saveHistory();
    refreshLayers();
  }, [saveHistory, refreshLayers]);

  const selectAll = useCallback(() => {
    const canvas = fabricRef.current;
    if (!canvas) return;
    const objs = canvas.getObjects().filter((o) => !(o as any)._isGridLine && o.selectable);
    if (objs.length === 0) return;
    const sel = new fabric.ActiveSelection(objs, { canvas });
    canvas.setActiveObject(sel);
    canvas.renderAll();
  }, []);

  const groupSelected = useCallback(() => {
    const canvas = fabricRef.current;
    if (!canvas) return;
    const active = canvas.getActiveObject();
    if (!active || active.type !== "activeselection") return;
    const group = (active as fabric.ActiveSelection).toGroup();
    (group as any).id = `obj-${Date.now()}`;
    canvas.setActiveObject(group);
    canvas.renderAll();
    saveHistory();
    refreshLayers();
  }, [saveHistory, refreshLayers]);

  const ungroupSelected = useCallback(() => {
    const canvas = fabricRef.current;
    if (!canvas) return;
    const active = canvas.getActiveObject();
    if (!active || active.type !== "group") return;
    (active as fabric.Group).toActiveSelection();
    canvas.renderAll();
    saveHistory();
    refreshLayers();
  }, [saveHistory, refreshLayers]);

  const bringForward = useCallback(() => {
    const canvas = fabricRef.current;
    if (!canvas) return;
    const active = canvas.getActiveObject();
    if (!active) return;
    canvas.bringObjectForward(active);
    canvas.renderAll();
    saveHistory();
    refreshLayers();
  }, [saveHistory, refreshLayers]);

  const sendBackward = useCallback(() => {
    const canvas = fabricRef.current;
    if (!canvas) return;
    const active = canvas.getActiveObject();
    if (!active) return;
    canvas.sendObjectBackwards(active);
    canvas.renderAll();
    saveHistory();
    refreshLayers();
  }, [saveHistory, refreshLayers]);

  const bringToFront = useCallback(() => {
    const canvas = fabricRef.current;
    if (!canvas) return;
    const active = canvas.getActiveObject();
    if (!active) return;
    canvas.bringObjectToFront(active);
    canvas.renderAll();
    saveHistory();
    refreshLayers();
  }, [saveHistory, refreshLayers]);

  const sendToBack = useCallback(() => {
    const canvas = fabricRef.current;
    if (!canvas) return;
    const active = canvas.getActiveObject();
    if (!active) return;
    canvas.sendObjectToBack(active);
    canvas.renderAll();
    saveHistory();
    refreshLayers();
  }, [saveHistory, refreshLayers]);

  const alignObjects = useCallback((direction: "left" | "center" | "right" | "top" | "middle" | "bottom") => {
    const canvas = fabricRef.current;
    if (!canvas) return;
    const active = canvas.getActiveObjects();
    if (active.length < 2) return;
    const bounds = { left: Infinity, top: Infinity, right: -Infinity, bottom: -Infinity };
    active.forEach((obj) => {
      const b = obj.getBoundingRect();
      bounds.left = Math.min(bounds.left, b.left);
      bounds.top = Math.min(bounds.top, b.top);
      bounds.right = Math.max(bounds.right, b.left + b.width);
      bounds.bottom = Math.max(bounds.bottom, b.top + b.height);
    });
    active.forEach((obj) => {
      const b = obj.getBoundingRect();
      if (direction === "left") obj.set("left", bounds.left + (obj.left! - b.left));
      else if (direction === "center") obj.set("left", (bounds.left + bounds.right) / 2 - b.width / 2 + (obj.left! - b.left));
      else if (direction === "right") obj.set("left", bounds.right - b.width + (obj.left! - b.left));
      else if (direction === "top") obj.set("top", bounds.top + (obj.top! - b.top));
      else if (direction === "middle") obj.set("top", (bounds.top + bounds.bottom) / 2 - b.height / 2 + (obj.top! - b.top));
      else if (direction === "bottom") obj.set("top", bounds.bottom - b.height + (obj.top! - b.top));
      obj.setCoords();
    });
    canvas.renderAll();
    saveHistory();
  }, [saveHistory]);

  const distributeObjects = useCallback((direction: "horizontal" | "vertical") => {
    const canvas = fabricRef.current;
    if (!canvas) return;
    const active = canvas.getActiveObjects();
    if (active.length < 3) return;
    const sorted = [...active].sort((a, b) => direction === "horizontal" ? (a.left! - b.left!) : (a.top! - b.top!));
    const first = sorted[0].getBoundingRect();
    const last = sorted[sorted.length - 1].getBoundingRect();
    const totalSpace = direction === "horizontal"
      ? last.left + last.width - first.left
      : last.top + last.height - first.top;
    const totalObj = sorted.reduce((s, o) => {
      const b = o.getBoundingRect();
      return s + (direction === "horizontal" ? b.width : b.height);
    }, 0);
    const gap = (totalSpace - totalObj) / (sorted.length - 1);
    let cursor = direction === "horizontal" ? first.left : first.top;
    sorted.forEach((obj, i) => {
      const b = obj.getBoundingRect();
      if (i > 0) {
        if (direction === "horizontal") obj.set("left", cursor + (obj.left! - b.left));
        else obj.set("top", cursor + (obj.top! - b.top));
        obj.setCoords();
      }
      cursor += (direction === "horizontal" ? b.width : b.height) + gap;
    });
    canvas.renderAll();
    saveHistory();
  }, [saveHistory]);

  const lockObject = useCallback((obj?: fabric.FabricObject) => {
    const canvas = fabricRef.current;
    if (!canvas) return;
    const target = obj || canvas.getActiveObject();
    if (!target) return;
    const isLocked = !target.selectable;
    target.set({
      selectable: isLocked,
      evented: isLocked,
      lockMovementX: !isLocked,
      lockMovementY: !isLocked,
      lockRotation: !isLocked,
      lockScalingX: !isLocked,
      lockScalingY: !isLocked,
    });
    canvas.renderAll();
    refreshLayers();
  }, [refreshLayers]);

  const toggleVisibility = useCallback((obj: fabric.FabricObject) => {
    const canvas = fabricRef.current;
    if (!canvas) return;
    obj.set("visible", !obj.visible);
    canvas.renderAll();
    refreshLayers();
  }, [refreshLayers]);

  const zoomIn = useCallback(() => {
    const canvas = fabricRef.current;
    if (!canvas) return;
    const z = Math.min(canvas.getZoom() * 1.1, 5);
    canvas.setZoom(z);
    setZoom(z);
  }, []);

  const zoomOut = useCallback(() => {
    const canvas = fabricRef.current;
    if (!canvas) return;
    const z = Math.max(canvas.getZoom() / 1.1, 0.1);
    canvas.setZoom(z);
    setZoom(z);
  }, []);

  const zoomToFit = useCallback(() => {
    const canvas = fabricRef.current;
    if (!canvas) return;
    canvas.setZoom(1);
    canvas.viewportTransform = [1, 0, 0, 1, 0, 0];
    canvas.renderAll();
    setZoom(1);
  }, []);

  const zoomTo = useCallback((z: number) => {
    const canvas = fabricRef.current;
    if (!canvas) return;
    canvas.setZoom(z);
    setZoom(z);
  }, []);

  const exportAsPNG = useCallback(() => {
    const canvas = fabricRef.current;
    if (!canvas) return;
    const dataURL = canvas.toDataURL({ format: "png", quality: 1, multiplier: 2 });
    const link = document.createElement("a");
    link.href = dataURL;
    link.download = "canvas-export.png";
    link.click();
  }, []);

  const exportAsSVG = useCallback(() => {
    const canvas = fabricRef.current;
    if (!canvas) return;
    const svg = canvas.toSVG();
    const blob = new Blob([svg], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "canvas-export.svg";
    link.click();
    URL.revokeObjectURL(url);
  }, []);

  const exportAsJSON = useCallback(() => {
    const canvas = fabricRef.current;
    if (!canvas) return;
    const json = JSON.stringify(canvas.toJSON(["id", "customName"]), null, 2);
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "canvas-export.json";
    link.click();
    URL.revokeObjectURL(url);
  }, []);

  const loadFromJSON = useCallback((jsonStr: string) => {
    const canvas = fabricRef.current;
    if (!canvas) return;
    canvas.loadFromJSON(JSON.parse(jsonStr)).then(() => {
      canvas.renderAll();
      refreshLayers();
    });
  }, [refreshLayers]);

  const clearCanvas = useCallback(() => {
    const canvas = fabricRef.current;
    if (!canvas) return;
    canvas.clear();
    canvas.backgroundColor = "#ffffff";
    canvas.renderAll();
    setCanvasBg("#ffffff");
    undoStack.current = [];
    redoStack.current = [];
    refreshLayers();
  }, [refreshLayers]);

  const resizeCanvas = useCallback((width: number, height: number) => {
    const canvas = fabricRef.current;
    if (!canvas) return;
    canvas.setWidth(width);
    canvas.setHeight(height);
    canvas.renderAll();
    setCanvasSize({ width, height });
  }, []);

  const updateBrush = useCallback((size?: number, color?: string) => {
    const canvas = fabricRef.current;
    if (!canvas || !canvas.freeDrawingBrush) return;
    if (size !== undefined) {
      canvas.freeDrawingBrush.width = size;
      setBrushSize(size);
    }
    if (color !== undefined) {
      canvas.freeDrawingBrush.color = color;
      setBrushColor(color);
    }
  }, []);

  const selectLayerObject = useCallback((obj: fabric.FabricObject) => {
    const canvas = fabricRef.current;
    if (!canvas) return;
    canvas.setActiveObject(obj);
    canvas.renderAll();
  }, []);

  const renameObject = useCallback((obj: fabric.FabricObject, name: string) => {
    (obj as any).customName = name;
    refreshLayers();
  }, [refreshLayers]);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper || fabricRef.current) return;

    const canvasEl = document.createElement("canvas");
    wrapper.appendChild(canvasEl);

    const canvas = new fabric.Canvas(canvasEl, {
      width: canvasSize.width,
      height: canvasSize.height,
      backgroundColor: "#ffffff",
      selection: true,
      preserveObjectStacking: true,
      stopContextMenu: true,
    });
    fabricRef.current = canvas;

    const pencilBrush = new fabric.PencilBrush(canvas);
    pencilBrush.color = brushColor;
    pencilBrush.width = brushSize;
    canvas.freeDrawingBrush = pencilBrush;

    canvas.on("selection:created", (e) => {
      const objs = e.selected || [];
      setSelectedObjects(objs);
      syncEditorState(objs);
    });
    canvas.on("selection:updated", (e) => {
      const objs = e.selected || [];
      setSelectedObjects(objs);
      syncEditorState(objs);
    });
    canvas.on("selection:cleared", () => {
      setSelectedObjects([]);
    });
    canvas.on("object:modified", () => {
      const objs = canvas.getActiveObjects();
      syncEditorState(objs);
      saveHistory();
      refreshLayers();
    });
    canvas.on("object:added", () => { refreshLayers(); });
    canvas.on("object:removed", () => { refreshLayers(); });
    canvas.on("path:created", () => { saveHistory(); refreshLayers(); });
    canvas.on("mouse:wheel", (opt) => {
      const delta = opt.e.deltaY;
      let z = canvas.getZoom();
      z *= 0.999 ** delta;
      z = Math.max(0.1, Math.min(5, z));
      const point = new fabric.Point(opt.e.offsetX, opt.e.offsetY);
      canvas.zoomToPoint(point, z);
      setZoom(z);
      opt.e.preventDefault();
      opt.e.stopPropagation();
    });

    let isPanning = false;
    let lastPos = { x: 0, y: 0 };
    canvas.on("mouse:down", (opt) => {
      if ((opt.e as MouseEvent).altKey || activeTool === "pan") {
        isPanning = true;
        canvas.selection = false;
        lastPos = { x: (opt.e as MouseEvent).clientX, y: (opt.e as MouseEvent).clientY };
        canvas.setCursor("grabbing");
      }
    });
    canvas.on("mouse:move", (opt) => {
      if (isPanning) {
        const e = opt.e as MouseEvent;
        const vpt = canvas.viewportTransform!;
        vpt[4] += e.clientX - lastPos.x;
        vpt[5] += e.clientY - lastPos.y;
        lastPos = { x: e.clientX, y: e.clientY };
        canvas.requestRenderAll();
      }
    });
    canvas.on("mouse:up", () => {
      if (isPanning) {
        isPanning = false;
        canvas.selection = true;
        canvas.setCursor("default");
      }
    });

    canvas.on("object:moving", (opt) => {
      if (snapToGrid) {
        const obj = opt.target;
        const gridSize = 40;
        obj.set({
          left: Math.round((obj.left ?? 0) / gridSize) * gridSize,
          top: Math.round((obj.top ?? 0) / gridSize) * gridSize,
        });
      }
      const obj = opt.target;
      syncEditorState([obj]);
    });

    saveHistory();

    return () => {
      canvas.dispose();
      if (canvasEl.parentNode) canvasEl.parentNode.removeChild(canvasEl);
      fabricRef.current = null;
    };
  }, []);

  useEffect(() => {
    const canvas = fabricRef.current;
    if (!canvas || !canvas.freeDrawingBrush) return;
    canvas.freeDrawingBrush.color = brushColor;
    canvas.freeDrawingBrush.width = brushSize;
  }, [brushColor, brushSize]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement).tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if ((e.metaKey || e.ctrlKey) && e.key === "z" && !e.shiftKey) { e.preventDefault(); undo(); }
      if ((e.metaKey || e.ctrlKey) && (e.key === "y" || (e.key === "z" && e.shiftKey))) { e.preventDefault(); redo(); }
      if ((e.metaKey || e.ctrlKey) && e.key === "c") { e.preventDefault(); copyObject(); }
      if ((e.metaKey || e.ctrlKey) && e.key === "v") { e.preventDefault(); pasteObject(); }
      if ((e.metaKey || e.ctrlKey) && e.key === "a") { e.preventDefault(); selectAll(); }
      if (e.key === "Delete" || e.key === "Backspace") {
        const active = fabricRef.current?.getActiveObject();
        if (active && active.type !== "i-text") { e.preventDefault(); deleteSelected(); }
      }
      if (e.key === "Escape") {
        fabricRef.current?.discardActiveObject();
        fabricRef.current?.renderAll();
        setActiveTool("select");
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [undo, redo, copyObject, pasteObject, selectAll, deleteSelected, setActiveTool]);

  return {
    wrapperRef,
    fabricRef,
    activeTool,
    setActiveTool,
    selectedObjects,
    layers,
    editorState,
    canvasBackground,
    zoom,
    canvasSize,
    isDrawingMode,
    brushSize,
    brushColor,
    showGrid,
    snapToGrid,
    FONTS,
    addShape,
    addText,
    addImage,
    updateProperty,
    updateBackground,
    undo,
    redo,
    copyObject,
    pasteObject,
    deleteSelected,
    selectAll,
    groupSelected,
    ungroupSelected,
    bringForward,
    sendBackward,
    bringToFront,
    sendToBack,
    alignObjects,
    distributeObjects,
    lockObject,
    toggleVisibility,
    zoomIn,
    zoomOut,
    zoomToFit,
    zoomTo,
    exportAsPNG,
    exportAsSVG,
    exportAsJSON,
    loadFromJSON,
    clearCanvas,
    resizeCanvas,
    updateBrush,
    setBrushSize,
    setBrushColor,
    setShowGrid,
    setSnapToGrid,
    selectLayerObject,
    renameObject,
  };
}
