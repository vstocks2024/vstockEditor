import type { Metadata } from "next";
import "@/app/globals.css";
import React from "react";
import MainNestedLayout from "../_components/MainNestedLayout";

export const metadata: Metadata = {
  title: "Videos | V-Stocks",
  description: "Browse stock videos",
};

export default function VideosLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <MainNestedLayout>{children}</MainNestedLayout>;
}
