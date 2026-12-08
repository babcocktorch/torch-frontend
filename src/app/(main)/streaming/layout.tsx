import { PAGES } from "@/lib/constants";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Streaming",
  description:
    "Live streams, broadcasts and special events from The Babcock Torch.",
  path: PAGES.streaming,
});

export default function StreamingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
