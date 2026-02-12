"use client";
import useTemplateMenu from "../../../../context/useTemplateMenu";
import React, { memo, useCallback, useEffect, useRef } from "react";

const VectorsMenu = () => {
  const { openTemplateMenu, setOpenTemplateMenu } = useTemplateMenu();
  const divRef = useRef<HTMLDivElement>(null);
  const isActive = openTemplateMenu.vectors;

  const handleOpen = useCallback(() => {
    setOpenTemplateMenu({ vectors: true, videos: false, illustartions: false });
  }, [setOpenTemplateMenu]);

  useEffect(() => {
    const el = divRef.current;
    if (!el) return;
    el.addEventListener("mouseenter", handleOpen);
    return () => el.removeEventListener("mouseenter", handleOpen);
  }, [handleOpen]);

  return (
    <div
      ref={divRef}
      role="menuitem"
      className={`w-full py-2.5 px-3 rounded-lg text-sm font-medium transition-colors duration-200 cursor-pointer ${
        isActive
          ? "bg-[var(--color-primary)]/10 text-[var(--color-primary)] border-l-2 border-[var(--color-primary)] -ml-0.5 pl-3.5"
          : "text-[var(--color-text-primary)] hover:bg-[var(--color-bg-muted)] hover:text-[var(--color-primary)]"
      }`}
    >
      Vectors
    </div>
  );
};

export default memo(VectorsMenu);