"use client";
import { memo, useEffect, useRef, useState } from "react";
import { FaChevronDown } from "react-icons/fa6";
import TemplatesListWrapper from "./TemplatesListWrapper";

const TemplatesListItem = () => {
  const [open, setOpen] = useState(false);
  const liRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    const el = liRef.current;
    if (!el) return;

    const handleEnter = () => setOpen(true);
    const handleLeave = (e: MouseEvent) => {
      const related = e.relatedTarget as Node | null;
      if (related && el.contains(related)) return;
      setOpen(false);
    };

    // mouse hover behavior (kept)
    el.addEventListener("mouseenter", handleEnter);
    el.addEventListener("mouseleave", handleLeave);

    // close when clicking outside
    const handleDocumentClick = (ev: MouseEvent) => {
      const target = ev.target as Node | null;
      if (!el.contains(target)) setOpen(false);
    };
    document.addEventListener("click", handleDocumentClick);

    return () => {
      el.removeEventListener("mouseenter", handleEnter);
      el.removeEventListener("mouseleave", handleLeave);
      document.removeEventListener("click", handleDocumentClick);
    };
  }, []);

  return (
    <li
      ref={liRef}
      onClick={() => setOpen((v) => !v)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") setOpen((v) => !v);
      }}
      className="relative flex flex-row items-center gap-1.5 py-1.5 px-2 rounded-md group hover:bg-white/10 transition-colors duration-200"
    >
      <span className="text-white text-base font-medium cursor-pointer">Templates</span>
      <FaChevronDown
        className={`shrink-0 w-3.5 h-3.5 text-white/90 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        size={14}
        aria-hidden
      />
      <div
        className={`absolute left-0 top-full pt-1.5 z-50 transition-opacity duration-200 ease-out ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <TemplatesListWrapper />
      </div>
    </li>
  );
};

export default memo(TemplatesListItem);
