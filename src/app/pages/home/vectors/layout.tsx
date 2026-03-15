import type { Metadata } from "next";
import "@/app/globals.css";
import React from "react";
import MainNestedLayout from "../_components/MainNestedLayout";

export const metadata: Metadata = {
  title: "Vectors | V-Stocks",
  description: "Browse stock vectors",
};

export default function VectorsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <MainNestedLayout>{children}</MainNestedLayout>;
}
