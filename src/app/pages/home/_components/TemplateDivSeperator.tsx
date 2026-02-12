
"use client";
import React, { memo } from "react";

const TemplateDivSeperator = () => {
  return <div className="w-px bg-[var(--color-border)] self-stretch shrink-0" aria-hidden />;
};

export default memo(TemplateDivSeperator);