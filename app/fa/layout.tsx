import type { Metadata } from "next";
import RootShell from "../component/RootShell";
import { rootMetadata, rootViewport } from "../lib/rootmeta";

export const metadata: Metadata = rootMetadata;
export const viewport = rootViewport;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="fa">{children}</RootShell>;
}
