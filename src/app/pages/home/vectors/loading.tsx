"use client";

import { CgSpinner } from "react-icons/cg";

export default function VectorsLoading() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="flex flex-col items-center gap-3 text-[var(--color-text-muted)]">
        <CgSpinner className="animate-spin text-[var(--color-primary)]" size={36} />
        <p className="text-sm">Loading vectors for you...</p>
      </div>
    </div>
  );
}

